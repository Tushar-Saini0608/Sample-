function newsettimeout(duration) {
    return new Promise(function(resolve) {
        setTimeout(resolve, duration);
    });
}

newsettimeout(1000).then(function() {
    console.log("1sec time out is done");
    return newsettimeout(1000);
}).then(function() {
    console.log("2sec time out is done");
    return newsettimeout(3000);
}).then(function() {
    console.log("3 sec log");
});