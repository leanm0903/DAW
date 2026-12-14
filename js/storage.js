var GameStorage = (function () {
    'use strict';

    var RANKING_KEY = 'memotest-ranking';

    function getResults() {
        try {
            return JSON.parse(localStorage.getItem(RANKING_KEY)) || [];
        } catch (error) {
            return [];
        }
    }

    function saveResult(result) {
        var results = getResults();
        results.push(result);
        localStorage.setItem(RANKING_KEY, JSON.stringify(results));
    }

    function clearResults() {
        localStorage.removeItem(RANKING_KEY);
    }

    return {
        getResults: getResults,
        saveResult: saveResult,
        clearResults: clearResults
    };
})();
