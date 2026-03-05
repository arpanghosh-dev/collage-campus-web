'use client';
import { RootState } from '@/Redux/store';
import React from 'react';
import { useSelector } from 'react-redux';

const Header = () => {
  const { count } = useSelector((state: RootState) => state.user);
  return <div>Header {count}</div>;
};

export default Header;
