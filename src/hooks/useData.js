import { useContext } from 'react';
import { DataContext } from '../context/DataContextCreate';

export const useData = () => {
    return useContext(DataContext);
};