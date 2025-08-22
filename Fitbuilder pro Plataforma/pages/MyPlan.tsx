
import React, { useState } from 'react';
import { FitnessPlan, User, Meal } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface MyPlanProps {
  plan: FitnessPlan;
  user: User;
}

const MealCard: React.FC<{ meal: Meal }> = ({ meal }) => (
    <Card className="bg-surface-light flex-1 min-w-[250px] shadow-lg">
        <h4 className="font-bold text-primary">{meal.name}</h4>
        <p className="text-sm text-text-secondary">{meal.calories} kcal</p>
        <div className="text-xs text-text-secondary mt-2">
            <span>P: {meal.macros.protein}g</span> | <span>C: {meal.macros.carbs}g</span> | <span>G: {meal.macros.fat}g</span>
        </div>
        <ul className="list-disc list-inside text-sm mt-2 space-y-1">
            {meal.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
        </ul>
    </Card>
);

const ShoppingListModal: React.FC<{ list: string[], onClose: () => void }> = ({ list, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 animate-fade-in-up">
        <Card className="w-full max-w-md relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-2xl text-text-secondary hover:text-text-primary">&times;</button>
            <h2 className="text-xl font-bold mb-4 text-primary">Lista de Compras da Semana</h2>
            <ul className="space-y-2 max-h-96 overflow-y-auto pr-2">
                {list.map((item, i) => <li key={i} className="bg-surface-light p-2 rounded">{item}</li>)}
            </ul>
        </Card>
    </div>
);


const MyPlan: React.FC<MyPlanProps> = ({ plan, user }) => {
  const [showShoppingList, setShowShoppingList] = useState(false);

  const generateShoppingList = () => {
    const allIngredients = plan.dietPlan.weeklyDiet.flatMap(day => day.meals.flatMap(meal => meal.ingredients));
    const uniqueIngredients = [...new Set(allIngredients)];
    return uniqueIngredients;
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold">Seu Plano Personalizado</h1>
        <p className="text-text-secondary mt-1">Gerado por IA para o objetivo de "{user.goal}".</p>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Plano de Dieta</h2>
            <Button onClick={() => setShowShoppingList(true)}>Gerar Lista de Compras</Button>
        </div>
        <div className="space-y-6">
            {plan.dietPlan.weeklyDiet.map((dailyDiet, index) => (
                <div key={index}>
                    <h3 className="text-lg font-semibold mb-3 text-secondary">{dailyDiet.day} - <span className="text-sm text-text-secondary font-normal">Aprox. {dailyDiet.totalCalories} kcal</span></h3>
                    <div className="relative">
                       <div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6">
                           {dailyDiet.meals.map((meal, mealIndex) => <MealCard key={mealIndex} meal={meal} />)}
                       </div>
                       <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-surface pointer-events-none md:hidden"></div>
                    </div>
                </div>
            ))}
        </div>
      </Card>
      
      <Card>
        <h2 className="text-2xl font-bold mb-4">Plano de Treino</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {plan.workoutPlan.weeklyWorkout.map((dailyWorkout, index) => (
                <Card key={index} className="bg-surface-light">
                    <h3 className="text-lg font-semibold text-secondary">{dailyWorkout.day}</h3>
                    <p className="text-sm text-text-secondary mb-3">Foco: {dailyWorkout.focus}</p>
                    <ul className="space-y-2">
                        {dailyWorkout.exercises.map((ex, exIndex) => (
                            <li key={exIndex} className="flex justify-between">
                                <span>{ex.name}</span>
                                <span className="font-mono text-text-secondary">{ex.sets}x{ex.reps}</span>
                            </li>
                        ))}
                    </ul>
                </Card>
            ))}
        </div>
      </Card>
      {showShoppingList && <ShoppingListModal list={generateShoppingList()} onClose={() => setShowShoppingList(false)} />}
    </div>
  );
};

export default MyPlan;