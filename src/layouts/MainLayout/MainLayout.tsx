import { Outlet } from 'react-router-dom';
import { Navbar } from '../../shared/Navbar/Navbar';

export const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
};
