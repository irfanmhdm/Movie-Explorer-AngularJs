app.config(function ($routeProvider) {

    $routeProvider

        .when("/login", {
            templateUrl: "pages/login.html",
            controller: "movieController"
        })

        .when("/register", {
            templateUrl: "pages/register.html",
            controller: "movieController"
        })

        .when("/home", {
            templateUrl: "pages/home.html",
            controller: "movieController"
        })

        .when("/movies", {
            templateUrl: "pages/movies.html",
            controller: "movieController"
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
            templateUrl: "pages/about.html",
            controller: "movieController"
        })

        .otherwise({
            redirectTo: "/login"
        });

});
