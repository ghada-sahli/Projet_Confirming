import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { FloatLabelModule } from 'primeng/floatlabel';
import { MessageModule } from 'primeng/message';
import { UtilisateurService } from '@/core/services/utilisateur.service';
import { GroupeService } from '@/core/services/groupe.service';
import { BanqueService } from '@/core/services/banque.service';
import { User } from '@/core/models/user.model';
import { CreateUtilisateurRequest } from '@/core/models/utilisateur-request.model';

@Component({
    selector: 'app-user-form-dialog',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        InputTextModule,
        ButtonModule,
        SelectModule,
        FloatLabelModule,
        MessageModule,
    ],
    templateUrl: './user-form-dialog.html'
})
export class UserFormDialog implements OnInit, OnChanges {
    @Input() user: User | null = null;
    @Input() mode: 'create' | 'edit' = 'create';
    @Output() onSave = new EventEmitter<void>();
    @Output() onCancel = new EventEmitter<void>();

    formData: any = {
        login: '',
        email: '',
        telephone: '',
        typeUtilisateur: '',
        groupeId: null,
        banqueId: null,
        nom: '',
        prenom: '',
        matricule: '',
        role: '',
        agence: '',
        raisonSociale: '',
        nif: '',
        adresse: '',
        secteurActivite: '',
        registreCommerce: ''
    };

    typesUtilisateur = [
        { label: 'Administrateur', value: 'ADMINISTRATEUR' },
        { label: 'Agent Bancaire', value: 'AGENT_BANCAIRE' },
        { label: 'Donneur d\'Ordre', value: 'DONNEUR_ORDRE' },
        { label: 'Fournisseur', value: 'FOURNISSEUR' }
    ];

    groupes: any[] = [];
    banques: any[] = [];

    loading: boolean = false;
    errorMessage: string | null = null;

    constructor(
        private userService: UtilisateurService,
        private groupeService: GroupeService,
        private banqueService: BanqueService
    ) {}

    ngOnInit() {
        this.loadGroupes();
        this.loadBanques();
        this.initializeForm();
    }

    /**
     * Se déclenche à chaque fois que les @Input() changent
     * C'est ici que le formulaire sera rechargé quand on clique sur "Modifier"
     */
    ngOnChanges(changes: SimpleChanges) {
        if (changes['user'] || changes['mode']) {
            this.initializeForm();
        }
    }

    /**
     * Initialise ou réinitialise le formulaire selon le mode
     */
    private initializeForm() {
        if (this.mode === 'edit' && this.user) {
            // Mode EDIT : Charger toutes les données de l'utilisateur
            this.formData = {
                login: this.user.login,
                email: this.user.email,
                telephone: this.user.telephone || '',
                typeUtilisateur: this.user.typeUtilisateur,
                groupeId: this.user.groupe?.id || null,
                banqueId: this.user.banque?.id || null,
                
                // Champs spécifiques (utiliser 'as any' pour éviter les erreurs TypeScript)
                nom: (this.user as any).nom || '',
                prenom: (this.user as any).prenom || '',
                matricule: (this.user as any).matricule || '',
                role: (this.user as any).role || '',
                agence: (this.user as any).agence || '',
                raisonSociale: (this.user as any).raisonSociale || '',
                nif: (this.user as any).nif || '',
                adresse: (this.user as any).adresse || '',
                secteurActivite: (this.user as any).secteurActivite || '',
                registreCommerce: (this.user as any).registreCommerce || ''
            };
            
            console.log('📝 Mode EDIT - Données chargées:', this.formData);
            console.log('👤 Utilisateur sélectionné:', this.user);
        } else {
            // Mode CREATE : Formulaire vide
            this.formData = {
                login: '',
                email: '',
                telephone: '',
                typeUtilisateur: '',
                groupeId: null,
                banqueId: null,
                nom: '',
                prenom: '',
                matricule: '',
                role: '',
                agence: '',
                raisonSociale: '',
                nif: '',
                adresse: '',
                secteurActivite: '',
                registreCommerce: ''
            };
            console.log('📝 Mode CREATE - Formulaire vide');
        }

        // Réinitialiser le message d'erreur
        this.errorMessage = null;
    }

    loadGroupes() {
        this.groupeService.getAllGroupes().subscribe({
            next: (groupes: any[]) => {
                this.groupes = groupes.map((g: any) => ({
                    label: g.nomGroupe,
                    value: g.id
                }));
                console.log('✅ Groupes chargés:', this.groupes);
            },
            error: (err: any) => {
                console.error('❌ Erreur chargement groupes:', err);
            }
        });
    }

    loadBanques() {
        this.banqueService.getAllBanques().subscribe({
            next: (banques: any[]) => {
                this.banques = banques.map((b: any) => ({
                    label: b.nom,
                    value: b.id
                }));
                console.log('✅ Banques chargées:', this.banques);
            },
            error: (err: any) => {
                console.error('❌ Erreur chargement banques:', err);
            }
        });
    }

    isAdministrateur() {
        return this.formData.typeUtilisateur === 'ADMINISTRATEUR';
    }

    isAgentBancaire() {
        return this.formData.typeUtilisateur === 'AGENT_BANCAIRE';
    }

    isDonneurOrdre() {
        return this.formData.typeUtilisateur === 'DONNEUR_ORDRE';
    }

    isFournisseur() {
        return this.formData.typeUtilisateur === 'FOURNISSEUR';
    }

    save() {
        this.errorMessage = null;

        // Validation
        if (!this.formData.login || !this.formData.email || !this.formData.typeUtilisateur) {
            this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
            return;
        }

        this.loading = true;

        if (this.mode === 'create') {
            console.log('💾 Création utilisateur:', this.formData);
            this.userService.createUtilisateur(this.formData).subscribe({
                next: (response) => {
                    console.log('✅ Utilisateur créé:', response);
                    this.loading = false;
                    this.onSave.emit();
                },
                error: (err: any) => {
                    console.error('❌ Erreur création:', err);
                    this.errorMessage = err.error?.message || 'Erreur lors de la création';
                    this.loading = false;
                }
            });
        } else {
            console.log('💾 Modification utilisateur ID:', this.user!.id);
            console.log('📤 Données envoyées:', this.formData);
            
            this.userService.updateUtilisateur(this.user!.id, this.formData).subscribe({
                next: (response) => {
                    console.log('✅ Utilisateur modifié:', response);
                    this.loading = false;
                    this.onSave.emit();
                },
                error: (err: any) => {
                    console.error('❌ Erreur modification:', err);
                    this.errorMessage = err.error?.message || 'Erreur lors de la modification';
                    this.loading = false;
                }
            });
        }
    }

    cancel() {
        this.onCancel.emit();
    }
}