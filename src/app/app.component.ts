import { Component, Output, EventEmitter, signal } from '@angular/core';
import { Header } from './header/header';
import { UserInputComponent } from './user-input/user-input.component';
import { AnnualData, InvestmentInput } from './investment-input-output.model';
import { InvestmentResults } from './investment-results/investment-results';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [Header, UserInputComponent, InvestmentResults],
})
export class AppComponent {
  // resultsData?: AnnualData[];
  resultsData = signal<AnnualData[] | undefined>(undefined);

  OncalculateInvestmentResults(data: InvestmentInput) {
    const { initialInvestment, annualInvestment, expectedReturn, duration } = data;
    const annualData = [];
    let investmentValue = initialInvestment;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - annualInvestment * year - initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }
    this.resultsData.set(annualData);
  }

}
