require('dotenv').config();

const express = require("express");
const app = express();
const path =require("path");
const connection = require("./src/db.js"); // db.jsからconnectionをインポート
const session = require("express-session")
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));

app.use(express.urlencoded({extended: true}));

app.use(
session({
secret: process.env.SESSION_SECRET,
resave: false,
saveUninitialized: false,
})

);

app.use((req, res, next) => {
    if(req.session.userId === undefined) {
        console.log("ログインしていません");
        console.log("セッションid>>", req.session.userId);
        res.locals.username = "Guest";
        res.locals.isLoggedIn = false;
    }else {
        console.log("ログインしています");
        console.log("セッションid>>", req.session.userId);
        res.locals.username = req.session.username;
        res.locals.isLoggedIn = true;
    }
    console.log(res.locals.isLoggedIn);
    

    next();
})

app.get("/", (req, res) => {
    res.render("top.ejs");
});

app.get("/login", (req, res) => {
    res.render("login.ejs")
});

app.post('/login', (req, res) => {
  const email = req.body.email;

  connection.query(
    'SELECT * FROM users WHERE email = ?',
    [email],
    (error, results) => {
      if(results.length > 0) {
        if(req.body.password === results[0].password) {
          
          req.session.userId = results[0].id;
          req.session.username = results[0].username;

          res.redirect("/accounts/details/5");

        } else {
          res.redirect("/login");
        }
      }else {
        res.redirect("/login");
      }
    })
});

app.get("/logout", (req, res) => {
    req.session.destroy((error) => {
        res.redirect("/accounts");
    });
});

app.get("/accounts", (req, res) => {
    
    connection.query(
        'SELECT * FROM accounts', 
        (error, results) => {
            res.render('accounts.ejs', {accounts: results})
        }
    );
});

app.get("/home", (req, res) => {
    connection.query(
        'SELECT * FROM accounts WHERE id = 1', 
        (error, results) => {
          if(error) {
            console.error(error);
            console.log("DBエラー");

          }
          if(results.length === 0) {
            console.log("アカウントが見つかりません")            
          }

          res.render('home.ejs', {account: results[0]})
          console.log(results.name, results.balance)
        }
    );

    /*成功例>>>connection.query(
    'SELECT * FROM accounts WHERE id=?',
    [req.params.id],
    (error, results) => {
        if(error) {
            console.error(error);
            return res.status(500).send("DBエラー");
        }

        if(results.length === 0) {
            return res.status(404).send("アカウントが見つかりません")
        }

        res.render("details.ejs", {account: results[0]});
    }
);*/
});

app.get("/new", (req, res) => {
    res.render('new.ejs')
});

app.post("/create", (req, res) => {
    connection.query(
        'INSERT INTO accounts (name, balance) VALUE (?, ?)',
        [req.body.accountName, req.body.balance],
        (error, results) => {
            if(error) {
                console.error('データの挿入に失敗しました: ', error);
                return;
            }

            res.redirect("/accounts")
        }
    );
});

app.post("/accounts/details/:id/delete", (req, res) => {
    console.log(req.params.id);
    connection.query(
        'DELETE FROM accounts WHERE id=?',
        [req.params.id],
        (error, results) => {
            if(error) {
                console.error("削除エラー", error);
            }

            console.log("削除成功", results);
            res.redirect("/accounts");
        }
    );
   
});

app.get("/accounts/details/:id", (req, res) => {

    connection.query(
        'SELECT * FROM accounts WHERE id=?',
        [req.params.id],
        (error, results) => {
            if(error) {
                console.error(error);
                return res.status(500).send("DBエラー");
            }

            if(results.length === 0) {
                return res.status(404).send("アカウントが見つかりません")
            }

            res.render("details.ejs", {account: results[0]});
        }
    );
    
});

app.get("/accounts/details/:id/edit", (req, res) => {

    connection.query(
        'SELECT * FROM accounts WHERE id=?',
        [req.params.id],
        (error, results) => {
            if(error) {
                console.error(error);
                return res.status(500).send("DBエラー");
            }

            if(results.length === 0) {
                return res.status(404).send("アカウントが見つかりません")
            }

            res.render("edit.ejs", {account: results[0]});
        }
    );
});

app.post("/accounts/details/:id/edit", (req, res) => {
    
    connection.query(
        'UPDATE accounts SET name=?,balance=? WHERE id=?',
        [req.body.accountName, req.body.balance, req.params.id],
        (error, results) => {
            if(error) {
                console.error('データの更新に失敗しました: ', error);
                return;
            }

            res.redirect("/accounts");
        }
    );

});

app.listen(PORT);
