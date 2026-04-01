import React from 'react';

const NavBar = () => {
    return (
        <div class="navbar bg-base-100 shadow-sm px-6">
            <div class="flex-1">
                <a class="text-xl
                font-bold">Digitools</a>
            </div>
            <div class="didden lg:flex">
                <ul class="menu menu-horizontal px-1 gap-4">
                    <li><a>Products</a></li>
                    <li><a>Features</a></li>
                    <li><a>pricing</a></li>
                    <li><a>Testimonials</a></li>
                    <li><a>FAQ</a></li>
                </ul>
            </div>
            <div class="flex gap-3 items-center">
                <button class="btn btn-ghost">Login</button>
                <button class="btn btn-primary rounded-full">get Started</button>
            </div>
            
        </div>
    );
};

export default NavBar;