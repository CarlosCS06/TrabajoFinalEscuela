'use client';

import { logoutUser } from '../../lib/actions/auth';
import { Button } from '../ui/Button';


export function LogoutButton() {
    return (
        <span onClick={() => logoutUser()} className="cursor-pointer">
            Sign Out
        </span>
    )
}
