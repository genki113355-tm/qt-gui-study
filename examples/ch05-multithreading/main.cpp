#include <QGuiApplication>
#include <QQmlApplicationEngine>
#include <QQmlContext>
#include <QThread>
#include "WorkerObject.h"

int main(int argc, char *argv[]) {
    QGuiApplication app(argc, argv);

    QThread workerThread;
    auto *worker = new WorkerObject();
    worker->moveToThread(&workerThread);

    QObject::connect(&workerThread, &QThread::started, worker, &WorkerObject::doHeavyTask);
    QObject::connect(&workerThread, &QThread::finished, worker, &QObject::deleteLater);

    int ret = 0;
    {
        QQmlApplicationEngine engine;
        engine.rootContext()->setContextProperty("workerObj", worker);
        const QUrl url(QStringLiteral("qrc:/qt/qml/Ch05_Multithreading/Main.qml"));
        QObject::connect(
            &engine, &QQmlApplicationEngine::objectCreationFailed,
            &app, []() { QCoreApplication::exit(-1); },
            Qt::QueuedConnection);
        engine.load(url);

        workerThread.start();
        ret = app.exec();
    }

    workerThread.quit();
    workerThread.wait();
    return ret;
}
