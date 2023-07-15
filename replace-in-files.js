module.exports = {
    files: ["docs-v1/*.md"],
    from: /\.\.\/wiki\/([\w-.]+)/g,
    to: "../wiki/v1-$1"
}