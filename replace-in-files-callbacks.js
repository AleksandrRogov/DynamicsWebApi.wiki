module.exports = {
    files: ["docs-v1-callbacks/*.md"],
    from: /\.\.\/wiki\/([\w-.]+)/g,
    to: "../wiki/callbacks-$1"
}