define(
  ['knockout', 
    'ojs/ojbootstrap',
    'ojs/ojasyncvalidator-length',
    'ojs/ojvalidator-regexp',
    'ojs/ojinputtext',
    'ojs/ojformlayout',
    'ojs/ojvalidationgroup',
    'ojs/ojbutton'], 
  function (ko, Bootstrap, AsyncLengthValidator, RegExpValidator) {
    function CreateCustomerViewModel() {

        var self = this;

      this.customerName = ko.observable("");
      this.email = ko.observable("");
      this.type = ko.observable("");
      this.age = ko.observable("");

      this.message = ko.observable("");

      this.isProcessing = ko.observable(false);

      this.nameLengthValidator = new AsyncLengthValidator({
        min: 5,
        hintMessage: "Enter more than 5 characters",
        messageDetail: "Invalid name"
      })

      this.emailValidator = new RegExpValidator({
        pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
        hint: "Enter a valid email (example@example.com)",
        messageDetail: "Invalid email format"
     });

     this.ageValidator = {
        validate: (value) => {
            const num = parseInt(value, 10);
            if (isNaN(num) || num < 18 || num > 120) {
            return Promise.reject({
                summary: "Invalid Age",
                detail: "Age must be a number between 18 and 120"
            });
            }
            return Promise.resolve();
        },
        hint: "Enter age between 18 and 120"
     };


     //when we open the page , we treat it as invalid
    self.isFormInvalid = ko.observable(true);
    // Check validity of the group
    this.groupValidChanged = (event) => {
        // 'valid' means all fields are good, 'invalidHidden' or 'invalidShown' means not valid
        self.isFormInvalid(event.detail.value !== 'valid');
    };


      this.isFormValid = ko.computed(() => {
        return this.customerName() && this.email() && this.type() && this.age();
      });

      this.createCustomer = () => {
        const payload = {
          name: this.customerName(),
          email: this.email(),
          type: this.type(),
          age: parseInt(this.age(), 10)
        };

        this.isProcessing(true);
        fetch("http://localhost:8080/demo1/createCustomer", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        })
        .then(response => {
          if (!response.ok) {
            throw new Error("Network response was not ok " + response.statusText);
          }
          return response.text(); // endpoint returns string
        })
        .then(data => {
          console.log("Server response:", data);
          this.message("Customer created successfully!");
        })
        .catch(error => {
          console.error("Error:", error);
          this.message("Error creating customer: " + error.message);
        })
            .finally(() => this.isProcessing(false));
      };
    }

    return CreateCustomerViewModel;
  }
);





// define(
//   ['knockout', 'ojs/ojbootstrap','ojs/ojinputtext','ojs/ojformlayout','ojs/ojbutton'], 
//   function (ko, Bootstrap) {
//     function CreateCustomerViewModel() {
//       this.customerName = ko.observable("");
//       this.email = ko.observable("");
//       this.type = ko.observable("");
//       this.age = ko.observable("");

//       this.message = ko.observable("");

//       // Computed: enable submit only if all fields have values
//       this.isFormValid = ko.computed(() => {
//         return this.customerName() && this.email() && this.type() && this.age();
//       });

//       this.createCustomer = () => {
//         alert(
//           "Name: " + this.customerName() +
//           "\nEmail: " + this.email() +
//           "\nType: " + this.type() +
//           "\nAge: " + this.age()
//         );
//         console.log("Customer created");
//         this.message("Customer created successfully!");
//       };
//     }

//     return CreateCustomerViewModel;
//   }
// );
