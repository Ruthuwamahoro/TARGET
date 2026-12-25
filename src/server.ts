import app from './app.js';
import configENV from './config/env.js';
app.listen(configENV.port, () => {
    console.log(`Server is running on port ${configENV.port}`);
})