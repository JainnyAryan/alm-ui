define([
    'knockout',
    'ojs/ojselectsingle',
    'ojs/ojarraydataprovider',
    'ojs/ojknockout',
    'ojs/ojinputtext',
    'ojs/ojinputnumber',
    'ojs/ojformlayout',
    'ojs/ojbutton',
    'ojs/ojswitch',
    'ojs/ojmessage'
], function (ko, SelectSingle, ArrayDataProvider) {

    function CreateLoanViewModel() {
        const self = this;

        // Initial form data
        self.loanData = {
            customerId: ko.observable(),
            creditScore: ko.observable(),
            totalDebt: ko.observable(),
            employmentYears: ko.observable(),
            goodRepaymentHistory: ko.observable(true),
            income: ko.observable(),
            educationLevel: ko.observable(),
            loanType: ko.observable('PERSONAL'),
            requestedAmount: ko.observable(),
            proposedInterestRate: ko.observable()
        };

        // Loan Type options
        const loanTypes = [
            { value: 'PERSONAL', label: 'Personal' },
            { value: 'HOME', label: 'Home' },
            { value: 'AUTO', label: 'Auto' },
            { value: 'EDUCATION', label: 'Education' }
        ];
        self.loanTypeOptionsDP = new ArrayDataProvider(loanTypes, { keyAttributes: 'value' });

        // Message on submit
        self.submitMessage = ko.observable('');

        // Function to submit loan application
        self.submitLoanApplication = async () => {
            const payload = {
                customerId: self.loanData.customerId(),
                creditScore: self.loanData.creditScore(),
                totalDebt: self.loanData.totalDebt(),
                employmentYears: self.loanData.employmentYears(),
                goodRepaymentHistory: self.loanData.goodRepaymentHistory(),
                income: self.loanData.income(),
                educationLevel: self.loanData.educationLevel(),
                loanType: self.loanData.loanType(),
                requestedAmount: self.loanData.requestedAmount(),
                proposedInterestRate: self.loanData.proposedInterestRate()
            };

            try {
                const response = await fetch('http://localhost:8080/demo1/applyLoan', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const result = await response;
                    self.submitMessage('Loan application submitted successfully!');
                    console.log('Loan submitted:', result);
                } else {
                    const error = await response.text();
                    self.submitMessage('Failed to submit loan: ' + error);
                }

            } catch (error) {
                console.error('Error:', error);
                self.submitMessage('Error submitting loan application.');
            }
        };
    }

    return CreateLoanViewModel;
});
