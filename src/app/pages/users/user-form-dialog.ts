import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { MessageModule } from 'primeng/message';
import { StepperModule } from 'primeng/stepper';
import { UtilisateurService } from '@/core/services/utilisateur.service';
import { GroupeService } from '@/core/services/groupe.service';
import { BanqueService } from '@/core/services/banque.service';
import { User } from '@/core/models/user.model';

@Component({
    selector: 'app-user-form-dialog',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        InputTextModule,
        ButtonModule,
        SelectModule,
        MessageModule,
        StepperModule,
    ],
    templateUrl: './user-form-dialog.html',
    styleUrls: ['./user-form-dialog.scss']
})
export class UserFormDialog implements OnInit, OnChanges, AfterViewInit {
    @Input() user: User | null = null;
    @Input() mode: 'create' | 'edit' = 'create';
    @Input() typeFilter: string | null = null;
    @Output() onSave = new EventEmitter<void>();
    @Output() onCancel = new EventEmitter<void>();

    activeStep: number = 1;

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
        fax: '',  // ✅ AJOUTÉ (1/4)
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

    ngOnChanges(changes: SimpleChanges) {
        if (changes['user'] || changes['mode'] || changes['typeFilter']) {
            this.initializeForm();
        }
    }

    ngAfterViewInit() {
        setTimeout(() => {
            this.activeStep = 1;
        }, 0);
    }

    private initializeForm() {
        if (this.mode === 'edit' && this.user) {
            this.formData = {
                login: this.user.login,
                email: this.user.email,
                telephone: this.user.telephone || '',
                typeUtilisateur: this.user.typeUtilisateur,
                groupeId: this.user.groupe?.id || null,
                banqueId: this.user.banque?.id || null,
                nom: (this.user as any).nom || '',
                prenom: (this.user as any).prenom || '',
                matricule: (this.user as any).matricule || '',
                role: (this.user as any).role || '',
                agence: (this.user as any).agence || '',
                raisonSociale: (this.user as any).raisonSociale || '',
                nif: (this.user as any).nif || '',
                adresse: (this.user as any).adresse || '',
                fax: (this.user as any).fax || '',  // ✅ AJOUTÉ (2/4)
                secteurActivite: (this.user as any).secteurActivite || '',
                registreCommerce: (this.user as any).registreCommerce || ''
            };
        } else {
            this.formData = {
                login: '',
                email: '',
                telephone: '',
                typeUtilisateur: this.typeFilter || '',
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
                fax: '',  // ✅ AJOUTÉ (3/4)
                secteurActivite: '',
                registreCommerce: ''
            };
        }
        this.errorMessage = null;
        this.activeStep = 1;
    }

    loadGroupes() {
        this.groupeService.getAllGroupes().subscribe({
            next: (groupes: any[]) => {
                this.groupes = groupes.map((g: any) => ({
                    label: g.nomGroupe,
                    value: g.id
                }));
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

    isProfilStepVisible(): boolean {
        return this.isAdministrateur() || this.isAgentBancaire();
    }

    isEntrepriseStepVisible(): boolean {
        return this.isDonneurOrdre() || this.isFournisseur();
    }

    hasAdditionalSteps(): boolean {
        return this.isProfilStepVisible() || this.isEntrepriseStepVisible();
    }

    isStepValid(): boolean {
        if (this.activeStep === 1) {
            return !!this.formData.login && !!this.formData.email && !!this.formData.typeUtilisateur;
        }
        return true;
    }

    next() {
        if (!this.isStepValid()) {
            this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
            return;
        }
        this.errorMessage = null;
        this.activeStep++;
    }

    prev() {
        this.activeStep--;
        this.errorMessage = null;
    }

    save() {
        this.errorMessage = null;

        if (!this.formData.login || !this.formData.email || !this.formData.typeUtilisateur) {
            this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
            return;
        }

        this.loading = true;

        if (this.mode === 'create') {
            this.userService.createUtilisateur(this.formData).subscribe({
                next: (response) => {
                    this.loading = false;
                    this.resetForm();
                    this.onSave.emit();
                },
                error: (err: any) => {
                    this.errorMessage = err.error?.message || 'Erreur lors de la création';
                    this.loading = false;
                }
            });
        } else {
            this.userService.updateUtilisateur(this.user!.id, this.formData).subscribe({
                next: (response) => {
                    this.loading = false;
                    this.resetForm();
                    this.onSave.emit();
                },
                error: (err: any) => {
                    this.errorMessage = err.error?.message || 'Erreur lors de la modification';
                    this.loading = false;
                }
            });
        }
    }

    private resetForm() {
        this.formData = {
            login: '',
            email: '',
            telephone: '',
            typeUtilisateur: this.typeFilter || '',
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
            fax: '',  // ✅ AJOUTÉ (4/4)
            secteurActivite: '',
            registreCommerce: ''
        };
        this.activeStep = 1;
        this.errorMessage = null;
    }

    cancel() {
        this.onCancel.emit();
    }
}