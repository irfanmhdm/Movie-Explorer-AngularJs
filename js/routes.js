app.config(function ($routeProvider) {

    $routeProvider

        .when("/home", {

            templateUrl: "pages/home.html"

        })

        .when("/movies", {

            templateUrl: "pages/movies.html"

        })

        
        .when("/details/:id", {
    templateUrl: "pages/details.html",
    controller: "movieController"
})
        .when("/feedback", {
    templateUrl: "pages/feedback.html",
    controller: "movieController"
})

        .when("/about", {

            templateUrl: "pages/about.html"

        })

        .otherwise({

            redirectTo: "/home"

        });

});