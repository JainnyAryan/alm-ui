define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojtable',
    'ojs/ojbutton',
], function (ko, ArrayDataProvider) {

    function GetCustomersViewModel() {
        var self = this;

        // Observables
        self.customers = ko.observableArray([]);
        self.message = ko.observable("");

        self.dataProvider = new ArrayDataProvider(self.customers, {
            keyAttributes: "id"
        });

        self.getAllCustomers = function () {
            fetch("http://localhost:8080/demo1/getAllCustomers")
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error("Network error: " + response.statusText);
                    }
                    return response.json();
                })
                .then(function (data) {
                    console.log("Customers:", data);
                    self.customers.removeAll();
                    self.customers.push.apply(self.customers, data);
                    // self.message("Fetched " + data.length + " customer(s) successfully.");
                })
                .catch(function (error) {
                    console.error("Fetch error:", error);
                    self.message("Error fetching customers: " + error.message);
                });
        };
    }

    return GetCustomersViewModel; // 👈 Export the ViewModel
});
