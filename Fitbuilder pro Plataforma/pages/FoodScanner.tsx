
import React, { useState, useRef } from 'react';
import { User } from '../types';
import { analyzeFoodImage } from '../services/geminiService';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const CameraIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;

interface AnalysisResult {
    foodName: string;
    totalCalories: number;
    macros: { protein: number; carbs: number; fat: number; };
    recommendation: string;
}

const FoodScanner: React.FC<{ user: User }> = ({ user }) => {
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [base64Image, setBase64Image] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (file: File) => {
        setResult(null);
        setError(null);
        const reader = new FileReader();
        reader.onloadend = () => {
            const previewUrl = reader.result as string;
            setImagePreview(previewUrl);
            // remove "data:image/jpeg;base64,"
            const base64 = previewUrl.split(',')[1];
            setBase64Image(base64);
        };
        reader.readAsDataURL(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleImageChange(e.target.files[0]);
        }
    };
    
    const handleSubmit = async () => {
        if (!base64Image) {
            setError("Por favor, selecione uma imagem primeiro.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const analysisResult = await analyzeFoodImage(base64Image, user);
            setResult(analysisResult);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao analisar a sua refeição.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-8 max-w-2xl mx-auto animate-fade-in-up">
            <div className="text-center">
                <h1 className="text-3xl font-bold">Analisador de Refeições IA</h1>
                <p className="text-text-secondary mt-1">Fotografe a sua refeição e descubra a informação nutricional.</p>
            </div>
            
            <Card>
                <div className="flex flex-col items-center gap-4">
                    <div
                        className="w-full h-64 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-surface-light cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {imagePreview ? (
                            <img src={imagePreview} alt="Pré-visualização da refeição" className="h-full w-full object-contain rounded-lg" />
                        ) : (
                            <div className="text-center text-text-secondary">
                                <CameraIcon />
                                <p>Clique para carregar ou tirar uma foto</p>
                            </div>
                        )}
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/*"
                        capture="environment"
                    />
                     <Button onClick={handleSubmit} disabled={!imagePreview || isLoading}>
                        {isLoading ? 'A analisar...' : 'Analisar Refeição'}
                    </Button>
                </div>
            </Card>

            {isLoading && (
                 <Card className="text-center">
                    <LoadingSpinner className="mx-auto w-12 h-12" />
                    <p className="mt-4 text-text-secondary">A nossa IA está a analisar a sua foto...</p>
                </Card>
            )}

            {error && <Card className="border-red-500 bg-red-50 text-red-700">{error}</Card>}

            {result && (
                <Card className="animate-fade-in-up">
                    <h2 className="text-2xl font-bold text-primary mb-4">{result.foodName}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                         <div className="bg-surface-light p-4 rounded-lg text-center">
                             <p className="text-sm text-text-secondary">Calorias Estimadas</p>
                             <p className="text-3xl font-bold">{result.totalCalories} kcal</p>
                         </div>
                         <div className="bg-surface-light p-4 rounded-lg">
                             <h4 className="font-semibold mb-2 text-center">Macros</h4>
                             <div className="flex justify-around text-center">
                                 <div><p className="font-bold">{result.macros.protein}g</p><p className="text-xs">Proteína</p></div>
                                 <div><p className="font-bold">{result.macros.carbs}g</p><p className="text-xs">Carbs</p></div>
                                 <div><p className="font-bold">{result.macros.fat}g</p><p className="text-xs">Gordura</p></div>
                             </div>
                         </div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Recomendação da IA</h4>
                        <p className="text-text-secondary bg-surface-light p-4 rounded-lg">{result.recommendation}</p>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default FoodScanner;