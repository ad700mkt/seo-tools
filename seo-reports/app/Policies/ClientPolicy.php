<?php

namespace App\Policies;

use App\Models\Client;
use App\Models\User;

class ClientPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isManager() || $user->isAdmin();
    }

    public function view(User $user, Client $client): bool
    {
        if ($user->isAdmin()) {
            return true;
        }
        
        if ($user->isManager()) {
            return $client->manager_id === $user->id;
        }
        
        if ($user->isClient()) {
            return $client->id === $user->client_id;
        }
        
        return false;
    }

    public function create(User $user): bool
    {
        return $user->isManager() || $user->isAdmin();
    }

    public function update(User $user, Client $client): bool
    {
        if ($user->isAdmin()) {
            return true;
        }
        
        return $user->isManager() && $client->manager_id === $user->id;
    }

    public function delete(User $user, Client $client): bool
    {
        if ($user->isAdmin()) {
            return true;
        }
        
        return $user->isManager() && $client->manager_id === $user->id;
    }
}