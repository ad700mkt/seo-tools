<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class ClientController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        
        $clients = $user->managedClients()
            ->with(['reports' => function($query) {
                $query->latest('period')->limit(1);
            }])
            ->withCount('reports')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Clients/Index', [
            'clients' => $clients
        ]);
    }

    public function create()
    {
        return Inertia::render('Clients/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'domain' => 'required|url|max:255|unique:clients,domain',
            'industry' => 'required|string|max:255',
            'country' => 'required|string|max:255',
            'contact_email' => 'required|email|max:255',
            'contact_phone' => 'nullable|string|max:255',
            'address' => 'nullable|string|max:1000',
            'currency' => 'required|string|max:3',
            'timezone' => 'required|string|max:255',
            'brand_colors' => 'required|array',
            'brand_colors.primary' => 'required|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'brand_colors.secondary' => 'required|string|regex:/^#[0-9A-Fa-f]{6}$/',
        ]);

        // Handle logo upload
        $logoUrl = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2';
        if ($request->hasFile('logo')) {
            // In production, store the file properly
            $logoUrl = 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2';
        }

        // Create client
        $client = Client::create([
            ...$validated,
            'manager_id' => auth()->id(),
            'logo' => $logoUrl,
            'thresholds' => [
                'sessions' => ['good' => 10000, 'warning' => 5000],
                'visibility' => ['good' => 75, 'warning' => 50],
                'conversions' => ['good' => 100, 'warning' => 50]
            ],
            'is_active' => true,
        ]);

        // Generate client credentials
        $clientSlug = Str::slug($client->name);
        $clientEmail = $clientSlug . '@client.seo';
        $clientPassword = $clientSlug . '2024';

        // Create client user
        $clientUser = User::create([
            'name' => 'Cliente - ' . $client->name,
            'email' => $clientEmail,
            'password' => Hash::make($clientPassword),
            'role' => 'client',
            'client_id' => $client->id,
            'avatar' => 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
        ]);

        return redirect()->route('clients.show', $client)
            ->with('success', 'Cliente creado exitosamente')
            ->with('credentials', [
                'email' => $clientEmail,
                'password' => $clientPassword
            ]);
    }

    public function show(Client $client)
    {
        $this->authorize('view', $client);
        
        $client->load([
            'reports' => function($query) {
                $query->with(['keywords', 'ga4Data.channels', 'workPlanItems'])
                      ->latest('period');
            }
        ]);

        return Inertia::render('Clients/Show', [
            'client' => $client,
            'reports' => $client->reports,
            'latestReport' => $client->reports->first(),
            'monthlySummary' => $client->reports->first()?->monthly_summary
        ]);
    }

    public function edit(Client $client)
    {
        $this->authorize('update', $client);
        
        return Inertia::render('Clients/Edit', [
            'client' => $client
        ]);
    }

    public function update(Request $request, Client $client)
    {
        $this->authorize('update', $client);
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'domain' => ['required', 'url', 'max:255', Rule::unique('clients')->ignore($client->id)],
            'industry' => 'required|string|max:255',
            'country' => 'required|string|max:255',
            'contact_email' => 'required|email|max:255',
            'contact_phone' => 'nullable|string|max:255',
            'address' => 'nullable|string|max:1000',
            'currency' => 'required|string|max:3',
            'timezone' => 'required|string|max:255',
            'brand_colors' => 'required|array',
            'is_active' => 'boolean',
            'notes' => 'nullable|string|max:2000',
        ]);

        $client->update($validated);

        return back()->with('success', 'Cliente actualizado exitosamente');
    }

    public function destroy(Client $client)
    {
        $this->authorize('delete', $client);
        
        // Delete associated user
        if ($client->users()->exists()) {
            $client->users()->delete();
        }
        
        $client->delete();

        return redirect()->route('clients.index')
            ->with('success', 'Cliente eliminado exitosamente');
    }
}