<?php

namespace App\Policies;

use App\Models\Report;
use App\Models\User;

class ReportPolicy
{
    public function viewAny(User $user): bool
    {
        return true; // All authenticated users can view reports
    }

    public function view(User $user, Report $report): bool
    {
        if ($user->isAdmin()) {
            return true;
        }
        
        if ($user->isManager()) {
            return $report->manager_id === $user->id;
        }
        
        if ($user->isClient()) {
            return $report->client_id === $user->client_id && $report->is_visible;
        }
        
        return false;
    }

    public function create(User $user): bool
    {
        return $user->isManager() || $user->isAdmin();
    }

    public function update(User $user, Report $report): bool
    {
        if ($user->isAdmin()) {
            return true;
        }
        
        return $user->isManager() && $report->manager_id === $user->id;
    }

    public function delete(User $user, Report $report): bool
    {
        if ($user->isAdmin()) {
            return true;
        }
        
        return $user->isManager() && $report->manager_id === $user->id;
    }
}