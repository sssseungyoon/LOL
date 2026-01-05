document.addEventListener('DOMContentLoaded', () => {
    const api_key = "RGAPI-1d3f33da-42cc-4f9c-afd4-dafa188dac08";
    

    function getURL(region_url, api_category, params){
        return `${region_url}${api_category}${params}`
    }

    async function getTheMostRecentMatchTimeline() {
        let region_url = "https://asia.api.riotgames.com";
        let api_category = "/riot/account/v1/accounts/by-riot-id";
        const account_name = "seungyoon7744"
        const tag_line = "123"
        let params = `/${account_name}/${tag_line}`;

        try {
            // fetch account data to get the puuid 
            const account_response = await fetch(getURL(region_url, api_category, params), {
                method: "GET",
                headers: {
                    "X-Riot-Token": api_key,
                }
            })
            const account = await account_response.json();
            document.querySelector('h1').innerHTML = account.puuid;
            
            region_url = "https://sea.api.riotgames.com";
            api_category = `/lol/match/v5/matches/by-puuid/${account.puuid}/ids`;
            const matches_response = await fetch(getURL(region_url,api_category,""), {
                method: "GET",
                headers: {
                    "X-Riot-Token": api_key,
                }
            })
            // fetch matches data to get a list of match id 
            const matches = await matches_response.json();
            matches.forEach(match => {
                const li = document.createElement('li');
                li.innerHTML = match;
                document.querySelector('#main').append(li);
            })

            // use the most recent match id to fetch the timeline of that match
            const match_id = document.querySelector('li').innerHTML;
            api_category = `/lol/match/v5/matches/${match_id}/timeline`
            const timeline_reponse = await fetch(getURL(region_url,api_category,''), {
                method: "GET",
                headers:{
                    "X-Riot-Token": api_key,
                }
            });
            const timeline = await timeline_reponse.text();
            document.querySelector('#main').innerHTML = timeline;
        }
        catch(err){
            console.log(err);
        }
        
    }
    getTheMostRecentMatchTimeline();
})
