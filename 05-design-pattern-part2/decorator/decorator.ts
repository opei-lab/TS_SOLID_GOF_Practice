export { }

interface Component {
    getLogMessage(msg: string): string;
}

class Logger implements Component {
    getLogMessage(msg: string): string {
        return msg;
    }
}

abstract class Decorator implements Component {
    constructor(protected component: Component) { }

    abstract getLogMessage(msg: string): string;
}

class TimeStampDecorator extends Decorator {
    getLogMessage(msg: string): string {
        const date = new Date();
        const timestamp = date.toLocaleString("ja-JP");
        return this.component.getLogMessage(`${timestamp} ${msg}`);
    }
}

class LogLeveDecorator extends Decorator {
    constructor(
        component: Component,
        private logLevel: string,
    ) {
        super(component);
    }

    getLogMessage(msg: string): string {
        return this.component.getLogMessage(`${this.logLevel} ${msg}`);
    }
}

function run(){
    const logger = new Logger();
    const logLevel = new LogLeveDecorator(logger,"INFO");
    const timestamp = new TimeStampDecorator(logLevel);
    console.log(logger.getLogMessage("Design Pattern"));
    console.log(logLevel.getLogMessage("Design Pattern"));
    console.log(timestamp.getLogMessage("Design Pattern"));
}

run();