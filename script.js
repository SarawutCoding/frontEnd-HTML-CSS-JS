const navbarFuntion = () => {
    fetch('./components/navbar/navbar.html')
        .then(res => {
            if (!res.ok) throw new Error(res.status);
            return res.text();
        })
        .then(html => document.querySelector('#navbar').innerHTML = html)
        .catch(err => console.error(err));
}
navbarFuntion();