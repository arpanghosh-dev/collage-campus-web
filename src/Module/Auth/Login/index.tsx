'use client';
import { updateCount } from '@/Redux/Auth/user.slice';
import React from 'react';
import { useDispatch } from 'react-redux';

const Login = () => {
  const dispatch = useDispatch();
  return <div onClick={() => dispatch(updateCount())}>Login</div>;
};

export default Login;
