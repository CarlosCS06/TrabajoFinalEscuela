'use client';

import { useState, useActionState } from 'react';
import { Button } from '../ui/Button';
import { updateUser } from '../../lib/actions/auth';


export function EditProfileModal({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, dispatch] = useActionState(updateUser, null);

  if (!isOpen) {
    return <Button variant="outline" onClick={() => setIsOpen(true)}>Edit Profile</Button>
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
        <form action={async (formData) => {
          await dispatch(formData);
          if (!state?.error) setIsOpen(false);
        }} className="space-y-4">
          <input type="hidden" name="id" value={user?.id} />
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={user?.name}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Image URL</label>
            <input
              type="text"
              name="image"
              defaultValue={user?.image}
              className="w-full border rounded p-2"
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="ghost" type="button" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button type="submit">Save Changes</Button>
          </div>
          {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}
        </form>
      </div>
    </div>
  );
}
