plugins { id("com.android.application") }

android {
    namespace = "dk.dagensord"
    compileSdk = 35
    defaultConfig {
        applicationId = "dk.dagensord"
        minSdk = 26
        targetSdk = 35
        versionCode = 7
        versionName = "1.6"
    }
    // Appen viser de samme filer som webappen
    sourceSets["main"].assets.srcDir("../../web")
    buildTypes {
        // Signeret med den lokale debug-nøgle: fin til egen telefon, ikke til Google Play
        release { signingConfig = signingConfigs.getByName("debug") }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    lint { checkReleaseBuilds = false }
}
