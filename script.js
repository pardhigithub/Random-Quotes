let quote = document.getElementById('quoteId');
let author = document.getElementById('authorId');
let nextBtn = document.getElementById('nextBtn');
let preBtn = document.getElementById('preBtn');
let spinner = document.getElementById('spinner');

function showSpinner(show){
    spinner.style.display = show ? 'block' : 'none';
    quote.style.display = show ? 'none' : 'flex';
}

let quoteHistory = [];
let countIndex = -1;
let copyIndex = countIndex;

nextBtn.addEventListener('click', () => {
    showSpinner(true);
    fetch("http://api.quotable.io/random")
        .then(res => (
            data = res.json()
        ))
        .then(data => {
            quoteHistory.push({
                content: data.content,
                author: data.author
            });
            countIndex++;
            copyIndex = countIndex;
            quote.innerHTML = data.content;
            author.innerHTML = `<b>-<b>${data.author}` ;
        })
        .catch(() => {
            quote.innerHTML = "Failed to load quote 😢";
        })
        .finally(() => {
            showSpinner(false);
        })
})

preBtn.addEventListener('click', ()=>{
    if(copyIndex == 0) {
        quote.innerHTML = "No more previous Quotes";
        author.innerHTML = "<b>-Authon</b>"
    }
    else{
        quote.innerHTML = quoteHistory[copyIndex-1].content;
        author.innerHTML = `<b>-</b>${quoteHistory[copyIndex-1].author};`
        copyIndex--;
    }
})
