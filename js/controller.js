app.controller(
  "movieController",
  function ($scope, $routeParams, $rootScope, $location) {
    $scope.appName = "Movie Explorer";

    // -------------------- Authentication --------------------

    $scope.register = {};
    $scope.login = {};

    var users = JSON.parse(sessionStorage.getItem("users")) || [];

    $scope.registerUser = function () {
      // Check all fields
      if (
        !$scope.register.name ||
        !$scope.register.email ||
        !$scope.register.username ||
        !$scope.register.password ||
        !$scope.register.confirmPassword
      ) {
        alert("Please fill in all fields!");
        return;
      }

      // Password length validation
      if ($scope.register.password.length < 6) {
        alert("Password must be at least 6 characters long!");
        return;
      }

      // Password confirmation
      if ($scope.register.password !== $scope.register.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      // Check duplicate username
      for (var i = 0; i < users.length; i++) {
        if (
          users[i].username.toLowerCase() ===
          $scope.register.username.toLowerCase()
        ) {
          alert("Username already exists!");
          return;
        }
      }

      // Save new user
      users.push({
        name: $scope.register.name,
        email: $scope.register.email,
        username: $scope.register.username,
        password: $scope.register.password,
      });

      sessionStorage.setItem("users", JSON.stringify(users));

      alert("Registration Successful!");

      $scope.register = {};

      $location.path("/login");
    };

    $scope.loginUser = function () {
      var found = false;

      for (var i = 0; i < users.length; i++) {
        if (
          users[i].username === $scope.login.username &&
          users[i].password === $scope.login.password
        ) {
          found = true;

          sessionStorage.setItem("isLoggedIn", "true");
          sessionStorage.setItem("currentUser", JSON.stringify(users[i]));

          $rootScope.isLoggedIn = true;
          $rootScope.currentUser = users[i];

          $scope.login = {};

          $location.path("/home");

          break;
        }
      }

      if (!found) {
        alert("Invalid Username or Password");
      }
    };

    $scope.logout = function () {
      sessionStorage.removeItem("isLoggedIn");
      sessionStorage.removeItem("currentUser");

      $rootScope.isLoggedIn = false;
      $rootScope.currentUser = null;

      $location.path("/login");
    };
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
        poster: "images/posters/Interstellar.jpg",
        featured: true,
        description:
          "A team of astronauts travel through a mysterious wormhole in search of a new home for humanity as Earth becomes increasingly uninhabitable. Their journey tests love, sacrifice, and the limits of time.",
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
        featured: true,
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
        poster: "images/posters/avatar1.jpg",
        featured: true,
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
        featured: true,
      },
      {
        id: 5,
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        duration: "2h 32m",
        language: "English",
        director: "Christopher Nolan",
        cast: "Christian Bale",
        poster: "images/posters/dark-knight.jpg",
        featured: true,
      },

      {
        id: 6,
        title: "John Wick",
        genre: "Action",
        year: 2014,
        rating: 7.4,
        duration: "1h 41m",
        language: "English",
        director: "Chad Stahelski",
        cast: "Keanu Reeves",
        poster: "images/posters/john-wick.jpg",
        featured: false,
      },

      {
        id: 7,
        title: "The Matrix",
        genre: "Sci-Fi",
        year: 1999,
        rating: 8.7,
        duration: "2h 16m",
        language: "English",
        director: "The Wachowskis",
        cast: "Keanu Reeves",
        poster: "images/posters/matrix.jpg",
        featured: true,
      },

      {
        id: 8,
        title: "Dune",
        genre: "Sci-Fi",
        year: 2021,
        rating: 8.0,
        duration: "2h 35m",
        language: "English",
        director: "Denis Villeneuve",
        cast: "Timothée Chalamet",
        poster: "images/posters/dune1.jpg",
        featured: true,
      },

      {
        id: 9,
        title: "Blade Runner 2049",
        genre: "Sci-Fi",
        year: 2017,
        rating: 8.0,
        duration: "2h 44m",
        language: "English",
        director: "Denis Villeneuve",
        cast: "Ryan Gosling",
        poster: "images/posters/bladerunner2049.jpg",
        featured: false,
      },

      {
        id: 10,
        title: "Arrival",
        genre: "Sci-Fi",
        year: 2016,
        rating: 7.9,
        duration: "1h 56m",
        language: "English",
        director: "Denis Villeneuve",
        cast: "Amy Adams",
        poster: "images/posters/Arrival.jpg",
        featured: false,
      },

      {
        id: 11,
        title: "Mad Max: Fury Road",
        genre: "Action",
        year: 2015,
        rating: 8.1,
        duration: "2h",
        language: "English",
        director: "George Miller",
        cast: "Tom Hardy",
        poster: "images/posters/mad-max.jpg",
        featured: true,
      },

      {
        id: 12,
        title: "Jurassic Park",
        genre: "Adventure",
        year: 1993,
        rating: 8.2,
        duration: "2h 7m",
        language: "English",
        director: "Steven Spielberg",
        cast: "Sam Neill",
        poster: "images/posters/jurassic-park.jpg",
        featured: false,
      },
      {
        id: 13,
        title: "Pirates of the Caribbean",
        genre: "Adventure",
        year: 2003,
        rating: 8.1,
        duration: "2h 23m",
        language: "English",
        director: "Gore Verbinski",
        cast: "Johnny Depp",
        poster: "images/posters/pirates-of-the-carribean.jpg",
        featured: false,
      },

      {
        id: 14,
        title: "The Shawshank Redemption",
        genre: "Drama",
        year: 1994,
        rating: 9.3,
        duration: "2h 22m",
        language: "English",
        director: "Frank Darabont",
        cast: "Tim Robbins",
        poster: "images/posters/shawshank.jpg",
        featured: true,
      },

      {
        id: 15,
        title: "Forrest Gump",
        genre: "Drama",
        year: 1994,
        rating: 8.8,
        duration: "2h 22m",
        language: "English",
        director: "Robert Zemeckis",
        cast: "Tom Hanks",
        poster: "images/posters/forrest-gump.jpg",
        featured: true,
      },

      {
        id: 16,
        title: "The Pursuit of Happyness",
        genre: "Drama",
        year: 2006,
        rating: 8.0,
        duration: "1h 57m",
        language: "English",
        director: "Gabriele Muccino",
        cast: "Will Smith",
        poster: "images/posters/pursuit-of-happyness.jpg",
        featured: false,
      },

      {
        id: 17,
        title: "Se7en",
        genre: "Thriller",
        year: 1995,
        rating: 8.6,
        duration: "2h 7m",
        language: "English",
        director: "David Fincher",
        cast: "Brad Pitt",
        poster: "images/posters/se7en.jpg",
        featured: false,
      },

      {
        id: 18,
        title: "Shutter Island",
        genre: "Thriller",
        year: 2010,
        rating: 8.2,
        duration: "2h 18m",
        language: "English",
        director: "Martin Scorsese",
        cast: "Leonardo DiCaprio",
        poster: "images/posters/shutter-island.jpg",
        featured: true,
      },

      {
        id: 19,
        title: "Coco",
        genre: "Animation",
        year: 2017,
        rating: 8.4,
        duration: "1h 45m",
        language: "English",
        director: "Lee Unkrich",
        cast: "Anthony Gonzalez",
        poster: "images/posters/coco1.jpg",
        featured: false,
      },

      {
        id: 20,
        title: "Spider-Man: Into the Spider-Verse",
        genre: "Animation",
        year: 2018,
        rating: 8.4,
        duration: "1h 57m",
        language: "English",
        director: "Bob Persichetti",
        cast: "Shameik Moore",
        poster: "images/posters/spider-verse.jpg",
        featured: true,
      },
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
      "Thriller",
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

    $scope.totalGenres = [
      ...new Set(
        $scope.movies.map(function (movie) {
          return movie.genre;
        }),
      ),
    ].length;

    $scope.topRating = Math.max.apply(
      null,
      $scope.movies.map(function (movie) {
        return movie.rating;
      }),
    );

    $scope.featuredMovies = $scope.movies.filter(function (movie) {
      return movie.featured;
    }).length;

    // -------------------- Feedback --------------------

    $scope.feedback = {};

    $scope.feedbackList = [];

    $scope.submitFeedback = function () {
      if (
        !$scope.feedback.name ||
        !$scope.feedback.email ||
        !$scope.feedback.movie ||
        !$scope.feedback.rating ||
        !$scope.feedback.comment
      ) {
        return;
      }

      $scope.feedbackList.push(angular.copy($scope.feedback));

      alert("Thank you for your feedback!");

      $scope.feedback = {};
    };
  },
);
