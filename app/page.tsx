import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/page';

const page = () => {
    return (
        <>
            <Navbar />
            <main>
                <Home />
            </main>

        </>
    );
};

export default page;