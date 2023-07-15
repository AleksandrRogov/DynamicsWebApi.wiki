module.exports = {
    files: ["docs-v2/*.md"],
    from: /\.\.\/wiki\/Home#([\w-.]+)/g,
    to: "../wiki/v2-Home#$1"
}