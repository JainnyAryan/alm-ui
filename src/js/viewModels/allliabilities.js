define(['knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojtable',
    'ojs/ojmessage'], function(ko, ArrayDataProvider) {
    function LiabilitiesViewModel() {
        const self = this;

        self.liabilitiesRaw = ko.observableArray([]);
        self.loadError = ko.observable('');

        // Use ArrayDataProvider for oj-table datasource
        self.liabilities = new ArrayDataProvider(self.liabilitiesRaw, { keyAttributes: 'liabilityId' });

        // Define columns for the table
        self.columns = [
            { headerText: 'Liability ID', field: 'liabilityId' },
            { headerText: 'Customer ID', field: 'customerId' },
            { headerText: 'Type', field: 'liabilityType' },
            { headerText: 'Value', field: 'liabilityValue' },
            { headerText: 'Annual Interest Rate (%)', field: 'annualInterestRate' },
            { headerText: 'Interest Pay Back Date', field: 'interestPayBackDate' },
            { headerText: 'Creation Date', field: 'creationDate' },
            { headerText: 'Maturity Date', field: 'maturityDate' }
        ];

        self.loadLiabilities = async function() {
            try {
                const response = await fetch('http://localhost:8080/demo1/getAllLiabilities');
                if (response.ok) {
                    const data = await response.json();
                    self.liabilitiesRaw(data);
                    self.loadError('');
                } else {
                    self.loadError('Failed to load liabilities: ' + response.statusText);
                }
            } catch (e) {
                self.loadError('Error loading liabilities.');
            }
        };
    }

    return LiabilitiesViewModel;
});
