define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojinputnumber',
    'ojs/ojselectsingle',
    'ojs/ojbutton',
    'ojs/ojformlayout',
    'oj-c/date-picker',
    'ojs/ojmessage',
], function (ko, ArrayDataProvider) {
    function PurchaseBondViewModel() {
        const self = this;

        self.customerId = ko.observable();
        self.liabilityType = ko.observable('bond');
        self.liabilityValue = ko.observable();
        self.annualInterestRate = ko.observable();
        self.interestPayBackDate = ko.observable();
        self.maturityDate = ko.observable();

        // Calculate min date dynamically - today + 1 year
        self.minDate = ko.pureComputed(() => {
            const today = new Date();
            const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
            // Format as yyyy-mm-dd
            return nextYear.toISOString().split('T')[0];
        });


        // Example liability types, replace or extend if needed
        self.liabilityTypes = [
            { value: 'bond', label: 'Bond' },
            { value: 'note', label: 'Note' },
            { value: 'debenture', label: 'Debenture' }
        ];

        self.liabilityTypeDataProvider = new ArrayDataProvider(self.liabilityTypes, { keyAttributes: 'value' });

        self.submitMessage = ko.observable('');

        self.submitPurchase = async () => {
            self.submitMessage(''); // Clear previous message

            // Basic validation
            if (!self.customerId() || !self.liabilityType() || !self.liabilityValue() || !self.annualInterestRate() || !self.interestPayBackDate() || !self.maturityDate()) {
                self.submitMessage('Please fill in all required fields.');
                return;
            }

            // Prepare JSON body
            const body = {
                customerId: parseInt(self.customerId(), 10),
                liabilityType: self.liabilityType(),
                liabilityValue: parseFloat(self.liabilityValue()),
                annualInterestRate: parseFloat(self.annualInterestRate()),
                interestPayBackDate: self.interestPayBackDate(),
                maturityDate: self.maturityDate()
            };

            try {
                const response = await fetch('http://localhost:8080/demo1/purchaseBond', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(body)
                });

                if (response.ok) {
                    const result = await response.text();
                    self.submitMessage('Purchase successful! Response: ' + result);
                    // Optionally reset form here
                } else {
                    const errorText = await response.text();
                    self.submitMessage('Failed: ' + errorText);
                }
            } catch (err) {
                console.error(err);
                self.submitMessage('Error performing purchase.');
            }
        };
    }

    return PurchaseBondViewModel;
});
