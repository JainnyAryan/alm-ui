define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojtable',
    'ojs/ojmessage'
], function (ko, ArrayDataProvider) {
    function AssetListViewModel() {
        const self = this;

        self.assets = ko.observableArray([]);
        self.errorMessage = ko.observable('');

        self.columns = [
            { headerText: 'Asset ID', field: 'assetId' },
            { headerText: 'Customer ID', field: 'customerId' },
            { headerText: 'Principal Amount', field: 'outstandingPrincipalAmount' },
            { headerText: 'Interest Amount', field: 'outstandingInterestAmount' },
            { headerText: 'Interest Rate (%)', field: 'interestRate' },
            { headerText: 'Asset Type', field: 'assetType' },
            { headerText: 'Interest Payout Date', field: 'interestPayoutDate' },
            { headerText: 'Creation Date', field: 'creationDate' }
        ];

        self.dataProvider = new ArrayDataProvider(self.assets, { keyAttributes: 'assetId' });

        // Fetch assets on ViewModel initialization
        self.fetchAssets = async () => {
            try {
                const response = await fetch('http://localhost:8080/demo1/getAllAssets');
                if (response.ok) {
                    const data = await response.json();
                    self.assets(data);
                    self.errorMessage('');
                } else {
                    const errText = await response.text();
                    self.errorMessage('Failed to fetch assets: ' + errText);
                }
            } catch (error) {
                self.errorMessage('Error fetching assets: ' + error.message);
            }
        };

    }

    return AssetListViewModel;
});
