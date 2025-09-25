define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojtable',
    'ojs/ojbutton',
    'ojs/ojmessage'
], function(ko, ArrayDataProvider) {
    function LcrRecordsViewModel() {
        const self = this;

        self.lcrRecords = ko.observableArray([]);
        self.lcrRecordsDataProvider = new ArrayDataProvider(self.lcrRecords, { keyAttributes: 'recordId' });

        self.errorMessage = ko.observable('');

        self.fetchLcrRecords = async () => {
            self.errorMessage('');
            try {
                const response = await fetch('http://localhost:8080/demo1/getLcrRecord', {
                    method: 'GET',
                    headers: { 'Accept': '*/*' }
                });
                if (response.ok) {
                    const data = await response.json();
                    self.lcrRecords(data);
                } else {
                    const errorText = await response.text();
                    self.errorMessage('Failed to fetch records: ' + errorText);
                }
            } catch (err) {
                console.error(err);
                self.errorMessage('Error fetching records.');
            }
        };

        // Optional: fetch on load
        self.fetchLcrRecords();
    }

    return LcrRecordsViewModel;
});
