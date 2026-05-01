
"use client";
import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getSocket } from '@/src/lib/socket';
import { useAuth } from '@/src/context/AuthContext'; 
import { toast } from 'sonner';

export default function SocketProvider({ token, children }: { token?: string, children: React.ReactNode }) {
  const { user, fetchProfile } = useAuth(); 
  const router = useRouter();
  const fetchRef = useRef(fetchProfile);

  useEffect(() => {
    fetchRef.current = fetchProfile;
  }, [fetchProfile]);

  useEffect(() => {
    const socket = getSocket(token);

    const handleUpdate = async (payload: any) => {

      const myRoles = user?.roleIds || [];
      const amIAffected = payload._id && myRoles.includes(payload._id);

      if (amIAffected) {
        toast.success("Permissions updated!");
        
        if (fetchRef.current) {
          await fetchRef.current();
        }
        router.refresh();
      } else {
        console.log(' Update ignored: Not for my roles.');
      }
    };

    socket.on('role.updated', handleUpdate);
    socket.on('user.permissions', handleUpdate);

    if (!socket.connected) socket.connect();

    return () => {
      socket.off('role.updated', handleUpdate);
      socket.off('user.permissions', handleUpdate);
    };
  }, [token, router, user]);

  return <>{children}</>;
}
