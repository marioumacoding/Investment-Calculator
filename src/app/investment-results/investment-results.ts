import { Component, input } from '@angular/core';
import { AnnualData } from '../investment-input-output.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-investment-results',
  styleUrl: './investment-results.css',
  templateUrl: './investment-results.html',
})
export class InvestmentResults {

  results = input<AnnualData[] | undefined>(undefined);
}
