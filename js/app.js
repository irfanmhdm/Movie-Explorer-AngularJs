var app = angular.module("movieExplorer", ["ngRoute"]);

app.run(function ($rootScope, $location) {

    $rootScope.isLoggedIn = false;

    $rootScope.$on("$routeChangeStart", function (event, next) {

        var publicPages = [
            "/login",
            "/register"
        ];

        var current = next.$$route.originalPath;

        if (publicPages.indexOf(current) === -1 && !$rootScope.isLoggedIn) {

            event.preventDefault();

            $location.path("/login");

        }

    });

});