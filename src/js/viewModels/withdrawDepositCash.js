define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojinputnumber',
    'ojs/ojselectsingle',
    'ojs/ojbutton',
    'ojs/ojformlayout',
    'ojs/ojmessage',
], function (ko, ArrayDataProvider) {
    function CashOperationViewModel() {
        const self = this;

        // Options for the dropdown
        self.operationTypeOptions = [
            { value: 'deposit', label: 'Deposit' },
            { value: 'withdraw', label: 'Withdraw' }
        ];

        // Create ArrayDataProvider from options
        self.operationTypeDataProvider = new ArrayDataProvider(self.operationTypeOptions, { keyAttributes: 'value' });

        self.operationType = ko.observable('deposit'); // default

        self.liabilityId = ko.observable();
        self.amount = ko.observable();

        self.submitMessage = ko.observable('');

        self.submitOperation = async () => {
            const op = self.operationType();
            const id = self.liabilityId();
            const amt = self.amount();

            if (!id || !amt) {
                self.submitMessage('Please enter both Liability ID and Amount.');
                return;
            }

            let url = '';
            if (op === 'withdraw') {
                url = `http://localhost:8080/demo1/withdrawCash?liabilityId=${encodeURIComponent(id)}&amount=${encodeURIComponent(amt)}`;
            } else {
                url = `http://localhost:8080/demo1/depositCash?liabilityId=${encodeURIComponent(id)}&amount=${encodeURIComponent(amt)}`;
            }

            try {
                const response = await fetch(url, {
                    method: 'PATCH'
                });

                if (response.ok) {
                    self.submitMessage(`${op.charAt(0).toUpperCase() + op.slice(1)} operation successful!`);
                } else {
                    const errorText = await response.text();
                    self.submitMessage(`Failed: ${errorText}`);
                }
            } catch (err) {
                console.error(err);
                self.submitMessage('Error performing operation.');
            }
        };
    }

    return CashOperationViewModel;
});
