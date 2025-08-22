import React, { useState, useCallback, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User, FitnessPlan, ProgressEntry, Goal, ActivityLevel } from './types';
import { generateFitnessPlan } from './services/geminiService';

import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MyPlan from './pages/MyPlan';
import Progress from './pages/Progress';
import FoodScanner from './pages/FoodScanner';
import Settings from './pages/Settings';
import LoadingSpinner from './components/ui/LoadingSpinner';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import HowItWorks from './pages/HowItWorks';
import Terms from './pages/Terms';
import PlanGenerationLoader from './components/ui/PlanGenerationLoader';

// --- Helper Functions ---
const calculateWaterGoal = (weight: number, activityLevel: ActivityLevel): number => {
    let base = weight * 35; // 35ml per kg of body weight
    if (activityLevel === ActivityLevel.MEDIUM) base += 500;
    if (activityLevel === ActivityLevel.HIGH) base += 1000;
    return Math.round(base / 100) * 100; // Round to nearest 100ml
};

// --- MOCK DATABASE ---
const initialUsers: User[] = [
    {
        id: 'admin-001', email: 'gabriel.schulz.work@gmail.com', password: 'Biel2014@adm', role: 'admin',
        name: 'Gabriel Schulz', age: 30, weight: 80, height: 180, goal: Goal.MAINTAIN, activityLevel: ActivityLevel.HIGH, dietaryRestrictions: [], targetWeight: 80,
        createdAt: '2023-10-01T10:00:00Z', isBanned: false, waterIntake: { current: 0, goal: 3500 }
    }
];
// --- END MOCK DATABASE ---

const getStoredData = (key: string, defaultValue: any) => {
    try {
        const storedValue = localStorage.getItem(key);
        return storedValue ? JSON.parse(storedValue) : defaultValue;
    } catch (error) {
        console.error("Error reading from localStorage", error);
        return defaultValue;
    }
};

const setStoredData = (key: string, value: any) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Error writing to localStorage", error);
    }
};

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);
    
    const [allUsers, setAllUsers] = useState<User[]>(() => getStoredData('fitbuilder_users', initialUsers));
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [authError, setAuthError] = useState<string | undefined>(undefined);
    
    const [plan, setPlan] = useState<FitnessPlan | null>(null);
    const [progress, setProgress] = useState<ProgressEntry[]>([]);

    useEffect(() => {
        setStoredData('fitbuilder_users', allUsers);
    }, [allUsers]);
    
    useEffect(() => {
        if (currentUser) {
            setStoredData(`fitbuilder_plan_${currentUser.id}`, plan);
        }
    }, [plan, currentUser]);

    useEffect(() => {
        if (currentUser) {
            setStoredData(`fitbuilder_progress_${currentUser.id}`, progress);
        }
    }, [progress, currentUser]);

    useEffect(() => {
        const loggedInUserId = getStoredData('loggedInUserId', null);
        if (loggedInUserId) {
            const user = allUsers.find(u => u.id === loggedInUserId);
            if (user) {
                setCurrentUser(user);
                if (user.role === 'user' && user.age > 0) { // Check if onboarded
                    const userPlan = getStoredData(`fitbuilder_plan_${user.id}`, null);
                    const userProgress = getStoredData(`fitbuilder_progress_${user.id}`, []);
                    
                    if(userPlan){
                        setPlan(userPlan);
                        setProgress(userProgress);
                    } else {
                        setIsGeneratingPlan(true);
                         generateFitnessPlan(user, user).then(generatedPlan => { 
                            setPlan(generatedPlan);
                            // Set only the initial progress point
                            setProgress([{ date: new Date().toISOString(), weight: user.weight }])
                            setIsGeneratingPlan(false);
                        });
                    }
                }
            }
        }
        setIsLoading(false);
    }, []);

    const handleLogin = (email: string, pass: string) => {
        setAuthError(undefined);
        const user = allUsers.find(u => u.email === email && u.password === pass);
        if (user) {
            if(user.isBanned) {
                setAuthError('Esta conta foi banida. Contacte o suporte.');
                return;
            }
            setStoredData('loggedInUserId', user.id);
            setCurrentUser(user);
            if (user.role === 'user' && user.age > 0) {
                 const userPlan = getStoredData(`fitbuilder_plan_${user.id}`, null);
                 const userProgress = getStoredData(`fitbuilder_progress_${user.id}`, []);
                 setPlan(userPlan);
                 setProgress(userProgress);
                if (!userPlan) {
                    setIsGeneratingPlan(true);
                    generateFitnessPlan(user, user).then(generatedPlan => {
                        setPlan(generatedPlan);
                        // Set only the initial progress point
                        setProgress([{ date: new Date().toISOString(), weight: user.weight }])
                        setIsGeneratingPlan(false);
                    });
                }
            } else if (user.role === 'user' && user.age === 0) {
                setPlan(null);
            }
        } else {
            setAuthError('Email ou senha inválidos.');
        }
    };

    const handleRegister = (name: string, email: string, pass: string) => {
        setAuthError(undefined);
        
        const deviceAccounts = getStoredData('fitbuilder_device_accounts', []);
        if (deviceAccounts.length >= 2) {
            setAuthError('Limite de 2 contas por dispositivo atingido.');
            return;
        }

        if (allUsers.some(u => u.email === email)) {
            setAuthError('Este email já está a ser utilizado.');
            return;
        }
        const newUser: User = {
            id: `user-${Date.now()}`, name, email, password: pass, role: 'user',
            age: 0, weight: 0, height: 0, targetWeight: 0,
            goal: Goal.LOSE_WEIGHT, activityLevel: ActivityLevel.LOW, dietaryRestrictions: [],
            createdAt: new Date().toISOString(), isBanned: false, waterIntake: { current: 0, goal: 2000 }
        };
        setAllUsers(prev => [...prev, newUser]);
        setStoredData('fitbuilder_device_accounts', [...deviceAccounts, newUser.id]);
        setStoredData('loggedInUserId', newUser.id);
        setCurrentUser(newUser);
        setPlan(null);
    };
    
    const handleLogout = () => {
        localStorage.removeItem('loggedInUserId');
        setCurrentUser(null);
        setPlan(null);
        setProgress([]);
        setAuthError(undefined);
    };

    const handleOnboardingComplete = useCallback(async (quizData: any) => {
        if (!currentUser) return;
        setIsGeneratingPlan(true);

        const activityMap: { [key: string]: ActivityLevel } = {
            'Não pratico': ActivityLevel.LOW,
            '1-2 vezes/semana': ActivityLevel.MEDIUM,
            '3-5 vezes/semana': ActivityLevel.HIGH,
            '5+ vezes/semana': ActivityLevel.HIGH,
        };
        const activityLevel = activityMap[quizData.activityFrequency] || ActivityLevel.LOW;
        
        const goalMap: { [key: string]: Goal } = {
            'Emagrecer': Goal.LOSE_WEIGHT,
            'Ganhar massa muscular': Goal.GAIN_MUSCLE,
            'Definir o corpo': Goal.MAINTAIN,
            'Melhorar condicionamento': Goal.MAINTAIN,
            'Melhorar saúde': Goal.MAINTAIN,
        };
        const goal = goalMap[quizData.goal] || Goal.LOSE_WEIGHT;

        const waterGoal = calculateWaterGoal(quizData.weight, activityLevel);
        
        const updatedUser: User = {
            ...currentUser,
            name: quizData.name,
            age: parseInt(quizData.age, 10),
            weight: parseFloat(quizData.weight),
            height: parseInt(quizData.height, 10),
            targetWeight: parseFloat(quizData.targetWeight),
            goal: goal,
            activityLevel: activityLevel,
            dietaryRestrictions: quizData.dietaryRestrictions ? [quizData.dietaryRestrictions] : [],
            waterIntake: { current: 0, goal: waterGoal },
        };
        
        setAllUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
        setCurrentUser(updatedUser);

        try {
            const generatedPlan = await generateFitnessPlan(updatedUser, quizData);
            setPlan(generatedPlan);
            setProgress([{ date: new Date().toISOString(), weight: updatedUser.weight }]);
        } finally {
            setIsGeneratingPlan(false);
        }
    }, [currentUser]);

    const handleUpdateUser = (updatedUser: User) => {
        const waterGoal = calculateWaterGoal(updatedUser.weight, updatedUser.activityLevel);
        const finalUser = { ...updatedUser, waterIntake: { ...updatedUser.waterIntake, goal: waterGoal } };
        setCurrentUser(finalUser);
        setAllUsers(prev => prev.map(u => u.id === finalUser.id ? finalUser : u));
    };
    
    const handleAddProgress = (weight: number) => {
        if(!currentUser) return;
        const newEntry: ProgressEntry = { date: new Date().toISOString(), weight };
        setProgress(prev => [...prev, newEntry].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
        const updatedUser = {...currentUser, weight };
        handleUpdateUser(updatedUser);
    };
    
    const handleToggleBanUser = (userId: string) => {
        setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, isBanned: !u.isBanned } : u));
    };

    const handleDeleteUser = (userId: string) => {
        if (currentUser?.id === userId) {
            alert("Não pode excluir a sua própria conta de administrador.");
            return;
        }
        setAllUsers(prev => prev.filter(u => u.id !== userId));
    };

    const handleAddWater = (amount: number) => {
        if (!currentUser) return;
        const newIntake = Math.min(currentUser.waterIntake.current + amount, currentUser.waterIntake.goal);
        const updatedUser = { ...currentUser, waterIntake: { ...currentUser.waterIntake, current: newIntake } };
        setCurrentUser(updatedUser);
        setAllUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    };


    if (isLoading) {
        return <div className="flex items-center justify-center h-screen"><LoadingSpinner className="w-16 h-16"/></div>;
    }

    if (!currentUser) {
        return (
            <HashRouter>
                <Routes>
                    <Route path="/login" element={<Login onLogin={handleLogin} onRegister={handleRegister} error={authError} />} />
                    <Route path="*" element={<Navigate to="/login" />} />
                </Routes>
            </HashRouter>
        );
    }
    
    if (isGeneratingPlan) {
        return <PlanGenerationLoader />;
    }

    if (currentUser.role === 'user' && currentUser.age === 0) {
        return (
            <HashRouter>
                <Routes>
                    <Route path="/onboarding" element={<Onboarding onOnboardingComplete={handleOnboardingComplete} isLoading={isGeneratingPlan} />} />
                    <Route path="*" element={<Navigate to="/onboarding" />} />
                </Routes>
            </HashRouter>
        );
    }

    return (
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout onLogout={handleLogout} user={currentUser} />}>
            {currentUser.role === 'admin' ? (
              <>
                <Route index element={<AdminDashboard users={allUsers} />} />
                <Route path="gerir-utilizadores" element={<UserManagement users={allUsers.filter(u => u.role === 'user')} onToggleBan={handleToggleBanUser} onDelete={handleDeleteUser} />} />
                <Route path="termos" element={<Terms />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            ) : (
              <>
                <Route index element={<Dashboard user={currentUser} progress={progress} onAddWater={handleAddWater} />} />
                <Route path="plano" element={plan ? <MyPlan plan={plan} user={currentUser} /> : <Navigate to="/" />} />
                <Route path="progresso" element={<Progress user={currentUser} progress={progress} onAddProgress={handleAddProgress} />} />
                <Route path="food-scanner" element={<FoodScanner user={currentUser} />} />
                <Route path="configuracoes" element={<Settings user={currentUser} onUpdateUser={handleUpdateUser} />} />
                <Route path="como-funciona" element={<HowItWorks />} />
                <Route path="termos" element={<Terms />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Route>
        </Routes>
      </HashRouter>
    );
};

export default App;