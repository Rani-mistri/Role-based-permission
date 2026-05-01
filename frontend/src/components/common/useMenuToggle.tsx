"use client";
import { useQuery, useQueryClient } from '@tanstack/react-query';

const MENU_STATE_KEY = ['menuOpen'];

export const useMenuToggle = () => {
  const queryClient = useQueryClient();

  const { data: isMenuOpen = true } = useQuery({
    queryKey: MENU_STATE_KEY,
    queryFn: () => true, 
    enabled: true, 
    initialData: true,
  });

  const toggleMenu = () => {
    queryClient.setQueryData(MENU_STATE_KEY, (prev: boolean) => !prev);
  };


  const closeMenu = () => {
    queryClient.setQueryData(MENU_STATE_KEY, true);
  };

  return { isMenuOpen, toggleMenu, closeMenu };
};
