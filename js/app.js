var app = angular.module("movieExplorer", ["ngRoute"]);

app.run(function ($rootScope, $location) {

    $rootScope.isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";

    var currentUser = sessionStorage.getItem("currentUser");

    if (currentUser) {
        $rootScope.currentUser = JSON.parse(currentUser);
    }

    $rootScope.$on("$routeChangeStart", function (event, next) {

        if (!next || !next.$$route) return;

        var path = next.$$route.originalPath;

        var publicPages = ["/login", "/register"];

        // Not logged in → protect private pages
        if (publicPages.indexOf(path) === -1 && !$rootScope.isLoggedIn) {

            event.preventDefault();
            $location.path("/login");
            return;

        }

        // Already logged in → don't allow login/register
        if ($rootScope.isLoggedIn && publicPages.indexOf(path) !== -1) {

            event.preventDefault();
            $location.path("/home");

        }

    });

});