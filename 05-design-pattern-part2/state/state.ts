export { }

interface UserState {
    isAutenticated(): boolean;
    displayPage();
    nextState(): UserState;
}

class AuthorizedState implements UserState {
    isAutenticated(): boolean {
        return true;
    }

    displayPage() {
        console.log("TOPページ");
    }

    nextState(): UserState {
        return new UnAuthorizedState();
    }
}

class UnAuthorizedState implements UserState {
    isAutenticated(): boolean {
        return false;
    }

    displayPage() {
        console.log("エラーページ: 認証されていません");
    }

    nextState(): UserState {
        return new AuthorizedState();
    }
}

class User {
    private state: UserState = new UnAuthorizedState();

    isAuthenticated(): boolean {
        return this.state.isAutenticated();
    }

    displayPage() {
        this.state.displayPage();
    }

    switchState() {
        this.state = this.state.nextState();
    }
}

function run() {
    const user = new User();
    console.log(user.isAuthenticated());
    user.displayPage();

    user.switchState();
    console.log(user.isAuthenticated())
    user.displayPage();
}

run();