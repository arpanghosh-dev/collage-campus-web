import MainLayout from '@/Components/Layouts/MainLayout/MainLayout';
import Login from '@/Module/Auth/Login';
import React from 'react';

const page = () => {
  return (
    <MainLayout>
      <Login />
    </MainLayout>
  );
};

export default page;
