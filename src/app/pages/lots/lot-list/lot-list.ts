import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageService, ConfirmationService } from 'primeng/api';

import { LotService } from '@/core/services/lot.service';
import { AuthService } from '@/core/services/auth.service';  // ✅ AJOUTÉ
import { Lot, StatutLotLabels, StatutLotSeverity } from '@/core/models/lot.model';

@Component({
  selector: 'app-lot-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    TagModule,
    ToastModule,
    ConfirmDialogModule,
    InputTextModule,
    TooltipModule,
    ProgressSpinnerModule
  ],
  templateUrl: './lot-list.html',
  styleUrls: ['./lot-list.scss'],
  providers: [MessageService, ConfirmationService]
})
export class LotListComponent implements OnInit {
  lots: Lot[] = [];
  loading: boolean = false;
  searchValue: string = '';
  isAgent: boolean = false;

  StatutLotLabels = StatutLotLabels;
  StatutLotSeverity = StatutLotSeverity;

  constructor(
    private lotService: LotService,
    private authService: AuthService,  // ✅ AJOUTÉ
    private router: Router,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit() {
    // ✅ CORRECTION : Utiliser AuthService au lieu de localStorage
    const user = this.authService.getCurrentUser();
    this.isAgent = user?.typeUtilisateur === 'AGENT_BANCAIRE' || user?.typeUtilisateur === 'ADMINISTRATEUR';
    
    this.loadLots();
  }

  loadLots() {
    this.loading = true;
    
    const lotsObservable = this.isAgent 
        ? this.lotService.getLotsEnAttente()
        : this.lotService.getMesLots();
    
    lotsObservable.subscribe({
      next: (lots) => {
        this.lots = lots.sort((a, b) => {
          const dateA = new Date(a.dateCreation).getTime();
          const dateB = new Date(b.dateCreation).getTime();
          return dateB - dateA;
        });
        this.loading = false;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: 'Impossible de charger les lots'
        });
        this.loading = false;
      }
    });
  }

  creerNouveauLot() {
    this.router.navigate(['/lots/creer']);
  }

  voirDetails(numeroLot: string) {
    this.router.navigate(['/lots', numeroLot]);
  }

  supprimerLot(lot: Lot) {
    if (lot.statut === 'FINANCE' || lot.statut === 'EN_COURS_FINANCEMENT') {
      this.messageService.add({
        severity: 'error',
        summary: 'Action impossible',
        detail: 'Impossible de supprimer un lot financé ou en cours de financement'
      });
      return;
    }

    this.confirmationService.confirm({
      message: `Voulez-vous vraiment supprimer le lot ${lot.numeroLot} ? Cette action supprimera également toutes les factures du lot.`,
      header: 'Confirmation de suppression',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',
      acceptLabel: 'Supprimer',
      rejectLabel: 'Annuler',
      accept: () => {
        this.lotService.supprimerLot(lot.numeroLot).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Succès',
              detail: 'Lot supprimé avec succès'
            });
            this.loadLots();
          },
          error: (err) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Erreur',
              detail: err.error?.message || 'Impossible de supprimer le lot'
            });
          }
        });
      }
    });
  }

  getStatutIcon(statut: string): string {
    const icons: Record<string, string> = {
      'EN_ATTENTE_VALIDATION': 'pi-clock',
      'VALIDE': 'pi-check',
      'EN_COURS_FINANCEMENT': 'pi-sync',
      'FINANCE': 'pi-check-circle',
      'REJETE': 'pi-times-circle',
      'PARTIELLEMENT_FINANCE': 'pi-info-circle'
    };
    return icons[statut] || 'pi-circle';
  }

  getTotalLots(): number {
    return this.lots.length;
  }

  getLotsEnAttente(): number {
    return this.lots.filter(l => l.statut === 'EN_ATTENTE_VALIDATION').length;
  }

  getLotsValides(): number {
    return this.lots.filter(l => l.statut === 'VALIDE' || l.statut === 'FINANCE').length;
  }

  getMontantTotal(): number {
    return this.lots.reduce((sum, lot) => sum + lot.montantTotal, 0);
  }

  getStatutLabel(statut: string): string {
    return StatutLotLabels[statut as keyof typeof StatutLotLabels] || statut;
  }

  getStatutSeverity(statut: string): 'success' | 'secondary' | 'info' | 'warn' | 'danger' | 'contrast' {
    return StatutLotSeverity[statut as keyof typeof StatutLotSeverity] || 'secondary';
  }
}