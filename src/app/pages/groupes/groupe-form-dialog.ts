import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { MessageModule } from 'primeng/message';
import { GroupeService } from '../../core/services/groupe.service';

@Component({
    selector: 'app-groupe-form-dialog',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        InputTextModule,
        ButtonModule,
        FloatLabelModule,
        MessageModule,
    // InputTextareaModule removed because template uses native <textarea> to avoid package resolution issues
    ],
    templateUrl: './groupe-form-dialog.html'
})
export class GroupeFormDialog implements OnInit {
    @Input() groupe: any = null;
    @Input() mode: 'create' | 'edit' = 'create';
    @Output() onSave = new EventEmitter<void>();
    @Output() onCancel = new EventEmitter<void>();

    formData = {
        nomGroupe: '',
        description: '',
        actif: true
    };

    loading: boolean = false;
    errorMessage: string | null = null;

    constructor(private groupeService: GroupeService) {}

    ngOnInit() {
        if (this.mode === 'edit' && this.groupe) {
            this.formData = {
                nomGroupe: this.groupe.nomGroupe,
                description: this.groupe.description || '',
                actif: this.groupe.actif
            };
        }
    }

    save() {
        this.errorMessage = null;

        // Validation
        if (!this.formData.nomGroupe || !this.formData.nomGroupe.trim()) {
            this.errorMessage = 'Le nom du groupe est obligatoire';
            return;
        }

        this.loading = true;

        if (this.mode === 'create') {
            this.groupeService.createGroupe(this.formData).subscribe({
                next: () => {
                    this.loading = false;
                    this.onSave.emit();
                },
                error: (err) => {
                    this.errorMessage = err.error?.message || 'Erreur lors de la création';
                    this.loading = false;
                }
            });
        } else {
            this.groupeService.updateGroupe(this.groupe.id, this.formData).subscribe({
                next: () => {
                    this.loading = false;
                    this.onSave.emit();
                },
                error: (err) => {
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