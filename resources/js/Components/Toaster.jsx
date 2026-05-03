// src/components/Toaster.jsx
import React, { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../../css/customToastStyles.css'; 

const Toaster = ({ message, type }) => {
  useEffect(() => {
    if (message) {
      switch (type) {
        case 'success':
          toast.success(message);
          break;
        case 'error':
          toast.error(message);
          break;
        case 'info':
          toast.info(message);
          break;
        case 'warning':
          toast.warning(message);
          break;
        default:
          toast(message);
      }
    }
  }, [message, type]);

  return <ToastContainer />;
};

export default Toaster;
