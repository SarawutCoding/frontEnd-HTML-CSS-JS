const navbarFuntion = () => {
    fetch('./components/navbar/navbar.html')
        .then(res => {
            if (!res.ok) throw new Error(res.status);
            return res.text();
        })
}