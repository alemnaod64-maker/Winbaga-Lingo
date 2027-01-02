package com.winbaga.lingo;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.view.HapticFeedbackConstants;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;

import java.util.ArrayList;
import java.util.Locale;

/** Shows the app's own bundled pages and gives them the phone's German voice, speech recognition and touch feedback. */
public class MainActivity extends Activity {

    private static final String HOST = WebViewAssetLoader.DEFAULT_DOMAIN;
    private static final String START = "https://" + HOST + "/assets/www/index.html";
    private static final int SPEECH = 7;

    private WebView web;
    private TextToSpeech tts;
    private volatile boolean voice;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);

        web = new WebView(this);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.bars));
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);

        // Keep the page clear of the status bar, camera cut-out, navigation bar and keyboard.
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, in) -> {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);

        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return loader.shouldInterceptRequest(r.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if ("mailto".equals(r.getUrl().getScheme())) { // the contact address on the About page
                    try { startActivity(new android.content.Intent(android.content.Intent.ACTION_SENDTO, r.getUrl())); }
                    catch (android.content.ActivityNotFoundException e) { /* no email app: the address stays readable */ }
                    return true;
                }
                return !HOST.equals(r.getUrl().getHost()); // the app opens nothing but its own pages
            }
        });
        web.addJavascriptInterface(new Bridge(), "WinbagaNative");
        web.loadUrl(START);

        tts = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS || tts == null) return;
            int r = tts.setLanguage(Locale.GERMANY);
            voice = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            js("window.dispatchEvent(new Event('native-voice'))");
        });

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::goBack);
        }
    }

    private void js(String code) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(code, null); });
    }

    /** The page decides first: leave a lesson, close a detail page, or go to the map. Otherwise the app closes. */
    private void goBack() {
        web.evaluateJavascript("!!(window.onAndroidBack && window.onAndroidBack())", r -> { if (!"true".equals(r)) finish(); });
    }

    @Override
    @SuppressWarnings("deprecation")
    @SuppressLint("GestureBackNavigation") // Android 13 and newer use the callback registered in onCreate
    public void onBackPressed() { goBack(); }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != SPEECH) return;
        ArrayList<String> said = result == RESULT_OK && data != null ? data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS) : null;
        js("window.onNativeSpeech && window.onNativeSpeech(" + (said == null ? "null" : new JSONArray(said).toString()) + ")");
    }

    @Override
    protected void onPause() { super.onPause(); if (tts != null) tts.stop(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    protected void onDestroy() {
        if (tts != null) { tts.shutdown(); tts = null; }
        if (web != null) { WebView w = web; web = null; w.destroy(); }
        super.onDestroy();
    }

    private Intent speechIntent() {
        return new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                .putExtra(RecognizerIntent.EXTRA_LANGUAGE, "de-DE")
                .putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
    }

    /** What the bundled page may call. */
    private final class Bridge {
        /** Progress is written to the app's own file at once, so switching off the device cannot lose it. */
        @JavascriptInterface
        @SuppressLint("ApplySharedPref")
        public void store(String progress) { getSharedPreferences("lingo", MODE_PRIVATE).edit().putString("progress", progress).commit(); }

        @JavascriptInterface
        public String load() { return getSharedPreferences("lingo", MODE_PRIVATE).getString("progress", ""); }

        @JavascriptInterface
        public boolean hasVoice() { return voice; }

        @JavascriptInterface
        public void speak(String text, float rate) {
            TextToSpeech t = tts;
            if (t == null || !voice || text == null) return;
            t.setSpeechRate(Math.max(.4f, Math.min(1.5f, rate)));
            t.speak(text.substring(0, Math.min(text.length(), 600)), TextToSpeech.QUEUE_FLUSH, null, "lingo");
        }

        @JavascriptInterface
        public boolean canListen() { return speechIntent().resolveActivity(getPackageManager()) != null; }

        @JavascriptInterface
        @SuppressWarnings("deprecation")
        public void listen() {
            runOnUiThread(() -> {
                try { startActivityForResult(speechIntent(), SPEECH); }
                catch (Exception e) { js("window.onNativeSpeech && window.onNativeSpeech(null)"); }
            });
        }

        @JavascriptInterface
        public void haptic() { runOnUiThread(() -> { if (web != null) web.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY); }); }
    }
}
