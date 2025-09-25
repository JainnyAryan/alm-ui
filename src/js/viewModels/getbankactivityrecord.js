define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojtable',
    'ojs/ojbutton',
    'ojs/ojmessage',
], function(ko, ArrayDataProvider) {
    function BankActivityViewModel() {
        const self = this;

        self.bankActivityRecords = ko.observableArray([]);
        self.bankActivityDataProvider = new ArrayDataProvider(self.bankActivityRecords, { keyAttributes: 'recordId' });

        self.errorMessage = ko.observable('');

        self.fetchBankActivityRecords = async () => {
            self.errorMessage('');
            try {
                const response = await fetch('http://localhost:8080/demo1/getBankActivityRecord', {
                    method: 'GET',
                    headers: { 'Accept': '*/*' }
                });

                if (response.ok) {
                    const data = await response.json();
                    self.bankActivityRecords(data);
                } else {
                    const errorText = await response.text();
                    self.errorMessage('Failed to fetch records: ' + errorText);
                }
            } catch (err) {
                console.error(err);
                self.errorMessage('Error fetching records.');
            }
        };

        // Optionally load data when ViewModel is instantiated
        self.fetchBankActivityRecords();
    }

    return BankActivityViewModel;
});
