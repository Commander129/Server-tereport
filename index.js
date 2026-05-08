require('dotenv').config();

const mineflayer = require('mineflayer');

function createBot() {

    const bot = mineflayer.createBot({
        host: process.env.HOST,
        port: parseInt(process.env.PORT),
        username: process.env.USERNAME,
        version: process.env.VERSION
    });

    // Botが入った時
    bot.once('spawn', () => {

        console.log('Bot joined server');

        bot.chat('ロビーボット起動!');
    });

    // プレイヤー参加時
    bot.on('playerJoined', (player) => {

        if (!player.username) return;

        setTimeout(() => {

            bot.chat(
                `${player.username} さん\n` +
                `サーバー選択:\n` +
                `1 = Survival\n` +
                `2 = PvP`
            );

        }, 2000);
    });

    // チャット受信
    bot.on('chat', (username, message) => {

        // 自分は無視
        if (username === bot.username) return;

        // Survivalへ転送
        if (message === '1') {

            bot.chat(`/server survival ${username}`);

            bot.chat(`${username} を Survival に転送しました`);
        }

        // PvPへ転送
        if (message === '2') {

            bot.chat(`/server pvp ${username}`);

            bot.chat(`${username} を PvP に転送しました`);
        }
    });

    // エラー表示
    bot.on('error', (err) => {
        console.log(err);
    });

    // 切断時に再接続
    bot.on('end', () => {

        console.log('Disconnected reconnecting...');

        setTimeout(createBot, 5000);
    });
}

createBot();
