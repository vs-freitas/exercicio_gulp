// Importa funções principais do Gulp
const { src, dest, parallel } = require('gulp');

// SASS
const sass = require('gulp-sass')(require('sass')); 

// JavaScript
const terser = require('gulp-terser'); // Ou 'gulp-uglify'

// Imagens
const imagemin = require('gulp-imagemin');


// Compilação do SASS
function compilaSass() {
    return src('./source/styles/*.scss')
        .pipe(sass({ 
            outputStyle: 'compressed' 
        }))
        .pipe(dest('./build/styles'));
}

// Compressão de Imagens
function comprimeImagens() {
    return src('./source/images/*')
        .pipe(imagemin())
        .pipe(dest('./build/images'));
}

// Compressão de JavaScript
function comprimeJavaScript() {
    return src('./source/scripts/*.js')
        .pipe(terser())
        .pipe(dest('./build/scripts'));
}

exports.default = parallel(compilaSass, comprimeImagens, comprimeJavaScript);