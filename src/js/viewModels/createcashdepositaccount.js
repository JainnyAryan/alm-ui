define([
    'knockout',
    'ojs/ojknockout',
    'ojs/ojinputnumber',
    'ojs/ojinputtext',
    'ojs/ojbutton',
    'ojs/ojformlayout',
    'ojs/ojmessage',
    'oj-c/date-picker'
], function(ko) {
    function CashDepositAccountViewModel() {
        const self = this;

        self.accountData = {
            customerId: ko.observable(),
            liabilityType: 'cash',
            annualInterestRate: ko.observable(),
            interestPayBackDate: ko.observable()
        };

        // Calculate min date dynamically - today + 1 year
        self.minInterestPayBackDate = ko.pureComputed(() => {
            const today = new Date();
            const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
            // Format as yyyy-mm-dd
            return nextYear.toISOString().split('T')[0];
        });

        self.submitMessage = ko.observable('');

        self.submitCreateAccount = async () => {
            const payload = {
                customerId: self.accountData.customerId(),
                liabilityType: self.accountData.liabilityType,
                annualInterestRate: self.accountData.annualInterestRate(),
                interestPayBackDate: self.accountData.interestPayBackDate()
            };

            try {
                const response = await fetch('http://localhost:8080/demo1/createCashDepositAccount', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    self.submitMessage('Cash Deposit Account created successfully!');
                } else {
                    const errorText = await response.text();
                    self.submitMessage('Failed to create account: ' + errorText);
                }
            } catch (error) {
                console.error('Error:', error);
                self.submitMessage('Error creating account.');
            }
        };
    }

    return CashDepositAccountViewModel;
});
