function buyGame(event){

    event.preventDefault();

    UserModel.email = FormView.getEmail();
    UserModel.username = FormView.getUsername();
    UserModel.password = FormView.getPassword();

    console.log(UserModel);

    alert("Purchase Successful!");

}