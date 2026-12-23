{
"permissions": {
"allow": [
"Read(src/**)",
"Glob(src/**)",
"Grep(src/**)"
],
"ask": [
"Write(src/**)",
"Edit(src/**)",
"Write(**)",
"Edit(**)",
"MultiEdit(**)",
"NotebookEdit(**)"
],
"deny": [
"Bash(rm -rf:_)",
"Bash(git push --force:_)",
"Read(.env)",
"Read(**/*.pem)",
"Read(**/secrets/**)"
]
}
}
