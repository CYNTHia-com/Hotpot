import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { POPULAR_MEALS, KITCHEN_TEAM, DELIVERY_TEAM, type PopularMeal, type StaffMember } from '../data/staff';

const DEFAULT_MEAL_IMAGE = require('../assets/hotpot/admin/meal-2b6bdbe0.png');

export interface NewMealInput { name: string; price: number; category: string; description?: string }
export interface NewStaffInput { name: string; phone: string; team: 'kitchen' | 'delivery' }

interface AdminValue {
  meals: PopularMeal[];
  kitchenTeam: StaffMember[];
  deliveryTeam: StaffMember[];
  addMeal: (input: NewMealInput) => void;
  addStaff: (input: NewStaffInput) => void;
  toggleStaff: (id: string) => void;
}

const AdminContext = createContext<AdminValue | null>(null);

let mealSeq = 1;
let staffSeq = 1;

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [meals, setMeals] = useState<PopularMeal[]>(POPULAR_MEALS);
  const [kitchenTeam, setKitchenTeam] = useState<StaffMember[]>(KITCHEN_TEAM);
  const [deliveryTeam, setDeliveryTeam] = useState<StaffMember[]>(DELIVERY_TEAM);

  const addMeal = useCallback((input: NewMealInput) => {
    setMeals((prev) => [{ id: `new-meal-${mealSeq++}`, name: input.name, sold: 0, image: DEFAULT_MEAL_IMAGE }, ...prev]);
  }, []);

  const addStaff = useCallback((input: NewStaffInput) => {
    const member: StaffMember = {
      id: `new-staff-${staffSeq++}`,
      name: input.name,
      role: input.team === 'kitchen' ? 'Kitchen Staff' : 'Rider',
      online: true,
    };
    if (input.team === 'kitchen') setKitchenTeam((p) => [...p, member]);
    else setDeliveryTeam((p) => [...p, member]);
  }, []);

  const toggleStaff = useCallback((id: string) => {
    const flip = (m: StaffMember) => (m.id === id ? { ...m, online: !m.online } : m);
    setKitchenTeam((p) => p.map(flip));
    setDeliveryTeam((p) => p.map(flip));
  }, []);

  const value = useMemo<AdminValue>(
    () => ({ meals, kitchenTeam, deliveryTeam, addMeal, addStaff, toggleStaff }),
    [meals, kitchenTeam, deliveryTeam, addMeal, addStaff, toggleStaff],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin(): AdminValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within an AdminProvider');
  return ctx;
}
