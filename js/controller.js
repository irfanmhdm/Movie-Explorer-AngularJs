app.controller("movieController", function ($scope, $routeParams) {

    $scope.appName = "Movie Explorer";

    // -------------------- Movies --------------------

    $scope.movies = [

        {
            id: 1,
            title: "Interstellar",
            genre: "Sci-Fi",
            year: 2014,
            rating: 8.7,
            duration: "2h 49m",
            language: "English",
            director: "Christopher Nolan",
            cast: "Matthew McConaughey",
            poster: "images/posters/interstellar.jpg",
            featured: true
        },

        {
            id: 2,
            title: "Inception",
            genre: "Sci-Fi",
            year: 2010,
            rating: 8.8,
            duration: "2h 28m",
            language: "English",
            director: "Christopher Nolan",
            cast: "Leonardo DiCaprio",
            poster: "images/posters/inception.jpg",
            featured: true
        },

        {
            id: 3,
            title: "Avatar",
            genre: "Sci-Fi",
            year: 2009,
            rating: 7.9,
            duration: "2h 42m",
            language: "English",
            director: "James Cameron",
            cast: "Sam Worthington",
            poster: "images/posters/avatar.jpg",
            featured: true
        },

        {
            id: 4,
            title: "Oppenheimer",
            genre: "Drama",
            year: 2023,
            rating: 8.4,
            duration: "3h",
            language: "English",
            director: "Christopher Nolan",
            cast: "Cillian Murphy",
            poster: "images/posters/oppenheimer.jpg",
            featured: true
        }

    ];

    // -------------------- Search / Filter --------------------

    $scope.searchText = "";
    $scope.selectedGenre = "";
    $scope.sortOption = "title";

    $scope.genres = [
        "Action",
        "Adventure",
        "Animation",
        "Comedy",
        "Drama",
        "Fantasy",
        "Horror",
        "Romance",
        "Sci-Fi",
        "Thriller"
    ];

    // -------------------- View Details --------------------

    $scope.viewMovie = function (movie) {
        window.location = "#!/details/" + movie.id;
    };

    // -------------------- Selected Movie --------------------

    $scope.selectedMovie = {};

    if ($routeParams.id) {

        var movieId = parseInt($routeParams.id);

        for (var i = 0; i < $scope.movies.length; i++) {

            if ($scope.movies[i].id === movieId) {
                $scope.selectedMovie = $scope.movies[i];
                break;
            }

        }

    }

    // -------------------- Dashboard --------------------

    $scope.totalMovies = $scope.movies.length;

    $scope.totalGenres = [...new Set($scope.movies.map(function (movie) {
        return movie.genre;
    }))].length;

    $scope.topRating = Math.max.apply(null, $scope.movies.map(function (movie) {
        return movie.rating;
    }));

    $scope.featuredMovies = $scope.movies.filter(function (movie) {
        return movie.featured;
    }).length;


    // -------------------- Feedback --------------------

$scope.feedback = {};

$scope.feedbackList = [];

$scope.submitFeedback = function () {

    if (!$scope.feedback.name ||
        !$scope.feedback.email ||
        !$scope.feedback.movie ||
        !$scope.feedback.rating ||
        !$scope.feedback.comment) {

        return;
    }

    $scope.feedbackList.push(angular.copy($scope.feedback));

    alert("Thank you for your feedback!");

    $scope.feedback = {};

};

});